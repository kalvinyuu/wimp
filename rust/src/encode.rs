use image::{DynamicImage, GenericImageView, Rgb, RgbImage, RgbaImage};
use ravif::{Encoder as AvifEncoder, Img, RGBA8};

use crate::error::AppError;

/// What the caller asked for. `quality` is the *native* encoder scale (1–100)
/// for each codec, not a normalised one: AVIF 50 ≈ WebP 80 ≈ JPEG 75. The
/// client is responsible for picking a sensible per-format default — see
/// `wimp/src/utils/encode.ts`.
#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum OutputFormat {
    Webp,
    Jpeg,
    Png,
    Avif,
}

impl OutputFormat {
    pub fn parse(value: &str) -> Result<Self, AppError> {
        match value {
            "webp" => Ok(Self::Webp),
            "jpeg" | "jpg" => Ok(Self::Jpeg),
            "png" => Ok(Self::Png),
            "avif" => Ok(Self::Avif),
            other => Err(AppError::UnsupportedFormat(other.to_string())),
        }
    }

    pub fn mime(self) -> &'static str {
        match self {
            Self::Webp => "image/webp",
            Self::Jpeg => "image/jpeg",
            Self::Png => "image/png",
            Self::Avif => "image/avif",
        }
    }

    pub fn name(self) -> &'static str {
        match self {
            Self::Webp => "webp",
            Self::Jpeg => "jpeg",
            Self::Png => "png",
            Self::Avif => "avif",
        }
    }

    /// Map a decoded input back to the format we can re-encode it as, so
    /// `format=keep` after a resize round-trips in the source format.
    pub fn from_image_format(format: image::ImageFormat) -> Option<Self> {
        match format {
            image::ImageFormat::WebP => Some(Self::Webp),
            image::ImageFormat::Jpeg => Some(Self::Jpeg),
            image::ImageFormat::Png => Some(Self::Png),
            _ => None,
        }
    }
}

#[derive(Debug, Clone, Copy)]
pub struct EncodeOptions {
    pub format: OutputFormat,
    /// 1–100, per-format scale. 100 means lossless for WebP.
    pub quality: u8,
}

impl EncodeOptions {
    pub fn new(format: OutputFormat, quality: Option<u8>) -> Result<Self, AppError> {
        let quality = quality.unwrap_or(match format {
            OutputFormat::Webp => 80,
            OutputFormat::Jpeg => 85,
            OutputFormat::Png => 100,
            OutputFormat::Avif => 50,
        });
        if !(1..=100).contains(&quality) {
            return Err(AppError::BadRequest(format!(
                "quality must be 1-100, got {quality}"
            )));
        }
        Ok(Self { format, quality })
    }
}

pub fn decode(bytes: &[u8]) -> Result<DynamicImage, AppError> {
    image::load_from_memory(bytes).map_err(|e| AppError::Decode(e.to_string()))
}

/// Downscale so the result fits inside `max_width` × `max_height`.
///
/// Halving first matters: a single Lanczos pass from 4000px to 400px samples
/// sparsely enough to alias. Repeated Triangle halving is a cheap box-ish
/// prefilter, then one Lanczos step lands the exact target size.
pub fn fit(img: DynamicImage, max_width: Option<u32>, max_height: Option<u32>) -> DynamicImage {
    let (width, height) = img.dimensions();
    let limit_w = max_width.filter(|v| *v > 0);
    let limit_h = max_height.filter(|v| *v > 0);

    let mut scale = 1.0_f64;
    if let Some(mw) = limit_w {
        if width > mw {
            scale = scale.min(f64::from(mw) / f64::from(width));
        }
    }
    if let Some(mh) = limit_h {
        if height > mh {
            scale = scale.min(f64::from(mh) / f64::from(height));
        }
    }
    if scale >= 1.0 {
        return img;
    }

    let target_w = ((f64::from(width) * scale).round() as u32).max(1);
    let target_h = ((f64::from(height) * scale).round() as u32).max(1);

    let mut current = img;
    loop {
        let (cw, ch) = current.dimensions();
        if cw <= target_w * 2 && ch <= target_h * 2 {
            break;
        }
        let next_w = (cw / 2).max(target_w);
        let next_h = (ch / 2).max(target_h);
        if next_w == cw && next_h == ch {
            break;
        }
        current = current.resize_exact(next_w, next_h, image::imageops::FilterType::Triangle);
    }

    current.resize_exact(target_w, target_h, image::imageops::FilterType::Lanczos3)
}

pub fn encode(img: &DynamicImage, options: EncodeOptions) -> Result<Vec<u8>, AppError> {
    match options.format {
        OutputFormat::Webp => encode_webp(img, options.quality),
        OutputFormat::Jpeg => encode_jpeg(img, options.quality),
        OutputFormat::Png => encode_png(img),
        OutputFormat::Avif => encode_avif(img, options.quality),
    }
}

fn encode_webp(img: &DynamicImage, quality: u8) -> Result<Vec<u8>, AppError> {
    let rgba = img.to_rgba8();
    let encoder = webp::Encoder::from_rgba(rgba.as_raw(), rgba.width(), rgba.height());
    let memory = if quality >= 100 {
        encoder.encode_lossless()
    } else {
        encoder.encode(f32::from(quality))
    };
    Ok(memory.to_vec())
}

fn encode_jpeg(img: &DynamicImage, quality: u8) -> Result<Vec<u8>, AppError> {
    // JPEG has no alpha channel. Flatten onto white rather than letting the
    // encoder drop the channel, so semi-transparent edges don't go black.
    let rgb = flatten_on_white(img);
    let mut out = Vec::new();
    image::codecs::jpeg::JpegEncoder::new_with_quality(&mut out, quality)
        .encode(
            rgb.as_raw(),
            rgb.width(),
            rgb.height(),
            image::ExtendedColorType::Rgb8,
        )
        .map_err(|e| AppError::Encode(e.to_string()))?;
    Ok(out)
}

fn encode_png(img: &DynamicImage) -> Result<Vec<u8>, AppError> {
    let mut out = Vec::new();
    img.write_to(&mut std::io::Cursor::new(&mut out), image::ImageFormat::Png)
        .map_err(|e| AppError::Encode(e.to_string()))?;
    Ok(out)
}

fn encode_avif(img: &DynamicImage, quality: u8) -> Result<Vec<u8>, AppError> {
    let rgba: RgbaImage = img.to_rgba8();
    // ravif wants a slice of packed RGBA8, not bytes. This copy is the boundary
    // between `image`'s buffer and ravif's; it is one allocation per request.
    let pixels: Vec<RGBA8> = rgba
        .pixels()
        .map(|p| RGBA8::new(p[0], p[1], p[2], p[3]))
        .collect();

    // Speed 8 is the "batch server" setting: ~2-3x WebP cost instead of ~10x.
    // Lower (1-4) is for one-off, maximum-compression exports.
    let encoded = AvifEncoder::new()
        .with_quality(f32::from(quality))
        .with_speed(8)
        .encode_rgba(Img::new(
            &pixels,
            rgba.width() as usize,
            rgba.height() as usize,
        ))
        .map_err(|e| AppError::Encode(e.to_string()))?;

    Ok(encoded.avif_file)
}

fn flatten_on_white(img: &DynamicImage) -> RgbImage {
    let rgba = img.to_rgba8();
    let mut out = RgbImage::new(rgba.width(), rgba.height());
    for (dst, src) in out.pixels_mut().zip(rgba.pixels()) {
        let alpha = u32::from(src[3]);
        let blend = |channel: u8| ((u32::from(channel) * alpha + 255 * (255 - alpha)) / 255) as u8;
        *dst = Rgb([blend(src[0]), blend(src[1]), blend(src[2])]);
    }
    out
}

#[cfg(test)]
mod tests {
    use super::*;

    fn solid(width: u32, height: u32) -> DynamicImage {
        DynamicImage::ImageRgba8(RgbaImage::from_pixel(
            width,
            height,
            image::Rgba([200, 40, 10, 255]),
        ))
    }

    #[test]
    fn fit_keeps_aspect_and_respects_both_limits() {
        let resized = fit(solid(1000, 500), Some(400), None);
        assert_eq!(resized.dimensions(), (400, 200));

        let resized = fit(solid(1000, 500), None, Some(100));
        assert_eq!(resized.dimensions(), (200, 100));

        let untouched = fit(solid(100, 100), Some(400), Some(400));
        assert_eq!(untouched.dimensions(), (100, 100));
    }

    #[test]
    fn fits_inside_a_huge_reduction() {
        // Exercises the halving loop rather than a single resample pass.
        let resized = fit(solid(4000, 3000), Some(200), None);
        assert_eq!(resized.dimensions(), (200, 150));
    }

    #[test]
    fn webp_quality_100_is_lossless_webp() {
        let bytes = encode(
            &solid(8, 8),
            EncodeOptions::new(OutputFormat::Webp, Some(100)).unwrap(),
        )
        .expect("webp encode");
        assert_eq!(&bytes[0..4], b"RIFF");
        assert_eq!(&bytes[8..12], b"WEBP");
    }

    #[test]
    fn avif_output_has_avif_brand() {
        let bytes = encode(
            &solid(8, 8),
            EncodeOptions::new(OutputFormat::Avif, Some(60)).unwrap(),
        )
        .expect("avif encode");
        assert!(bytes.len() > 32);
        assert!(bytes.windows(4).any(|w| w == b"avif"));
    }

    #[test]
    fn rejects_out_of_range_quality() {
        let err = EncodeOptions::new(OutputFormat::Webp, Some(0)).unwrap_err();
        assert!(matches!(err, AppError::BadRequest(_)));
    }
}
