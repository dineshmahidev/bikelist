export const DEFAULT_PLATE_REGION = { x: 0.34, y: 0.58, w: 0.32, h: 0.14 };

const MAX_DIMENSION = 2048;

/** Clamp a normalized blur region inside [0, 1] image bounds. */
export function normalizeRegion(region) {
    const x = Math.max(0, Math.min(0.98, Number(region.x) || 0));
    const y = Math.max(0, Math.min(0.98, Number(region.y) || 0));
    const w = Math.max(0.02, Math.min(1 - x, Number(region.w) || 0.02));
    const h = Math.max(0.02, Math.min(1 - y, Number(region.h) || 0.02));

    return { x, y, w, h };
}

/** Check whether a picked file is an image even when MIME type is empty. */
export function isImageFile(file) {
    if (!file) return false;

    return file.type.startsWith('image/') || /\.(jpe?g|png|webp|gif|bmp|avif)$/i.test(file.name);
}

function loadImage(source) {
    return new Promise((resolve, reject) => {
        const isFile = source instanceof File || source instanceof Blob;
        const url = isFile ? URL.createObjectURL(source) : source;
        const img = new Image();

        img.onload = () => {
            if (isFile) URL.revokeObjectURL(url);
            resolve(img);
        };

        img.onerror = () => {
            if (isFile) URL.revokeObjectURL(url);
            reject(new Error('Could not decode image'));
        };

        img.src = url;
    });
}

function toJpegName(name = 'photo.jpg') {
    const stripped = name.replace(/\.[^.]+$/, '');

    return `${stripped || 'photo'}.jpg`;
}

/**
 * Pixelate the given normalized regions on an image File or same-origin URL.
 * Returns a new JPEG File (or the original File when regions is empty).
 */
export async function blurImageRegions(source, regions, originalName = 'photo.jpg') {
    const valid = (regions ?? []).map(normalizeRegion);

    if (valid.length === 0 && source instanceof File) {
        return source;
    }

    try {
        const img = await loadImage(source);
        const natW = img.naturalWidth || img.width;
        const natH = img.naturalHeight || img.height;
        const scale = Math.min(1, MAX_DIMENSION / Math.max(natW, natH));
        const w = Math.max(1, Math.round(natW * scale));
        const h = Math.max(1, Math.round(natH * scale));

        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, w, h);

        for (const region of valid) {
            const rx = Math.round(region.x * w);
            const ry = Math.round(region.y * h);
            const rw = Math.max(4, Math.round(region.w * w));
            const rh = Math.max(4, Math.round(region.h * h));

            // Keep ~3 vertical blocks across the plate height so characters cannot be read.
            const block = Math.max(8, Math.round(Math.min(rw, rh) / 3.2), Math.round(Math.max(rw, rh) / 14));
            const small = document.createElement('canvas');
            small.width = Math.max(3, Math.round(rw / block));
            small.height = Math.max(2, Math.round(rh / block));

            const sctx = small.getContext('2d');
            sctx.drawImage(canvas, rx, ry, rw, rh, 0, 0, small.width, small.height);

            ctx.save();
            ctx.imageSmoothingEnabled = false;
            ctx.drawImage(small, 0, 0, small.width, small.height, rx, ry, rw, rh);
            ctx.restore();
        }

        const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/jpeg', 0.9));

        if (!blob) {
            return source instanceof File ? source : null;
        }

        return new File([blob], toJpegName(originalName), { type: 'image/jpeg' });
    } catch {
        return source instanceof File ? source : null;
    }
}
