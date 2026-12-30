export declare const compress: (input: ImageInput, options: CompressOptions) => Promise<CompressResult>;

export declare interface CompressOptions {
    targetSize: number | string;
    format?: "png" | "jpeg" | "webp" | "avif";
    quality?: number;
    maxWidth?: number;
    maxHeight?: number;
}

export declare interface CompressResult {
    blob: Blob;
    size: number;
    format: string;
    width: number;
    height: number;
}

export declare const convert: (input: ImageInput, options: ConvertOptions) => Promise<Blob>;

export declare interface ConvertOptions {
    format: "png" | "jpeg" | "webp" | "avif";
    quality?: number;
}

export declare const getMetadata: (input: ImageInput) => Promise<ImageMetadata>;

export declare type ImageInput = string | File | Blob | URL | HTMLImageElement | HTMLCanvasElement;

export declare interface ImageMetadata {
    width: number;
    height: number;
    format: string;
    size: number;
    hasAlpha: boolean;
}

export declare const resize: (input: ImageInput, options: ResizeOptions) => Promise<Blob>;

export declare interface ResizeOptions {
    width?: number;
    height?: number;
    fit?: "contain" | "cover" | "fill";
}

export declare const toBlob: (input: ImageInput, options?: ConvertOptions) => Promise<Blob>;

export declare const toDataURL: (input: ImageInput, options?: ConvertOptions) => Promise<string>;

export { }
