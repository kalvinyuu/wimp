import { default as default_2 } from 'react';

export declare namespace api {
    export {
        ImageInput,
        ImageMetadata,
        CompressOptions,
        CompressResult,
        ResizeOptions,
        ConvertOptions,
        getMetadata,
        compress,
        resize,
        convert,
        toDataURL,
        toBlob
    }
}

export declare type BlurMode = "marked" | "unmarked";

declare const compress: (input: ImageInput, options: CompressOptions) => Promise<CompressResult>;

declare interface CompressOptions {
    targetSize: number | string;
    format?: "png" | "jpeg" | "webp" | "avif";
    quality?: number;
    maxWidth?: number;
    maxHeight?: number;
}

declare interface CompressResult {
    blob: Blob;
    size: number;
    format: string;
    width: number;
    height: number;
}

declare const convert: (input: ImageInput, options: ConvertOptions) => Promise<Blob>;

declare interface ConvertOptions {
    format: "png" | "jpeg" | "webp" | "avif";
    quality?: number;
}

export declare interface CropRect {
    x: number;
    y: number;
    width: number;
    height: number;
}

export declare type CropState = "inactive" | "creating" | "set" | "moving" | "resizing";

export declare type Filter = "none" | "grayscale" | "sepia" | "vintage";

declare const getMetadata: (input: ImageInput) => Promise<ImageMetadata>;

declare type ImageInput = string | File | Blob | URL | HTMLImageElement | HTMLCanvasElement;

declare interface ImageMetadata {
    width: number;
    height: number;
    format: string;
    size: number;
    hasAlpha: boolean;
}

export declare interface Point {
    x: number;
    y: number;
}

declare const resize: (input: ImageInput, options: ResizeOptions) => Promise<Blob>;

export declare type ResizeHandle = "nw" | "ne" | "sw" | "se" | null;

declare interface ResizeOptions {
    width?: number;
    height?: number;
    fit?: "contain" | "cover" | "fill";
}

export declare interface TextObject {
    id: string;
    text: string;
    x: number;
    y: number;
    fontSize: number;
    fontFamily: string;
    color: string;
}

declare const toBlob: (input: ImageInput, options?: ConvertOptions) => Promise<Blob>;

declare const toDataURL: (input: ImageInput, options?: ConvertOptions) => Promise<string>;

export declare type Tool = "pencil" | "eraser" | "blur" | "text" | "crop";

export declare const Wimp: default_2.FC<WimpProps>;

declare interface WimpProps {
    initialImageUrl?: string;
}

export { }
