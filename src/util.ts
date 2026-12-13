import type { Vector2d } from 'konva/lib/types';

/**
 * Given an object like `const Foo { A: 0, B: 1 } as const;`, `Enum<typeof Foo>`
 * generates a type with a value for each key, e.g `0 | 1`.
 */
export type Enum<T> = T[keyof T];

/**
 * Gets the keys of fields that can be omitted from an object.
 */
export type OptionalKeys<T> = keyof {
    [K in keyof T as Omit<T, K> extends T ? K : never]: T[K];
};

/**
 * Gets keys of "boolean?" fields of an object.
 */
export type OptionalBooleanKeys<T> = {
    [K in keyof T]: K extends OptionalKeys<T> ? (T[K] extends boolean | undefined ? K : never) : never;
}[keyof T];

/**
 * Given a tagged union with a shared property named "type", extracts the type for a specific case.
 */
export type ExtractType<T extends { type: unknown }, K extends T['type']> = Extract<T, { type: K }>;

export function asArray<T>(x: Readonly<T> | readonly T[]): readonly T[] {
    return Array.isArray(x) ? x : [x as Readonly<T>];
}

export function clamp(x: number, min: number, max: number): number {
    return Math.min(Math.max(x, min), max);
}

export function degtorad(deg: number): number {
    return (deg * Math.PI) / 180;
}

export function radtodeg(rad: number): number {
    return (rad / Math.PI) * 180;
}

export function mod360(deg: number): number {
    return ((deg % 360) + 360) % 360;
}

/** Clamps the given rotation angle to be between -179 and +180 */
export function clampRotation(deg: number): number {
    return mod360(Math.round(deg) + 179) - 179;
}

export function rotateArray<T>(items: readonly T[], offset: number): T[] {
    offset = ((offset % items.length) + items.length) % items.length;

    return [...items.slice(offset), ...items.slice(0, offset)];
}

export function* combinations<T>(items: readonly T[]): Generator<[T, T]> {
    for (let i = 0; i < items.length; i++) {
        for (let j = i + 1; j < items.length; j++) {
            yield [items[i]!, items[j]!];
        }
    }
}

export function isNotNull<T>(x: T | null | undefined): x is null extends T ? never : undefined extends T ? never : T {
    return x !== null && x !== undefined;
}

export function* reversed<T>(items: readonly T[]): Generator<T> {
    for (let i = items.length - 1; i >= 0; i--) {
        yield items[i] as T;
    }
}

export function omit<T extends object, K extends keyof T>(obj: Readonly<T>, omitKey: K): Omit<T, K> {
    const result = { ...obj };
    delete result[omitKey];
    return result;
}

/**
 * Returns a copy of an object with an field set to the given value or omitted
 * if that value is either false or undefined.
 */
export function setOrOmit<T extends object, K extends OptionalKeys<T>>(obj: T, key: K, value: T[K]): T {
    if (value === false || value === undefined) {
        return omit(obj, key) as T;
    }
    return { ...obj, [key]: value };
}

export function commonValue<T, U>(objects: readonly T[], value: (object: T) => U): U | undefined {
    if (objects[0] === undefined) {
        return undefined;
    }

    const first = value(objects[0]);
    return objects.every((obj) => value(obj) === first) ? first : undefined;
}

export function getUrlFileExtension(url: string) {
    const parsed = URL.parse(url);
    if (!parsed) {
        return '';
    }

    const dotIndex = parsed.pathname.lastIndexOf('.');

    return dotIndex >= 0 ? parsed.pathname.substring(dotIndex) : '';
}

export function removeFileExtension(path: string) {
    return path.replace(/\..+?$/, '');
}

export function makeDisplayName(name: string) {
    name = name.trim();
    name = name.charAt(0).toUpperCase() + name.substring(1);
    return name.replaceAll(/\s+(.)/g, (_, c: string) => c.toUpperCase());
}

/**
 * Round `value` to the nearest multiple of `step`
 */
export function round(value: number, step?: number): number;
export function round(value: Vector2d, step?: number): Vector2d;
export function round(value: number | Vector2d, step = 1) {
    if (typeof value === 'number') {
        return Math.round(value / step) * step;
    }

    return {
        x: round(value.x, step),
        y: round(value.y, step),
    };
}

/**
 * Get the step value for rounding a value to `fractionDigits` decimal places.
 */
export function fractionDigitsToStep(fractionDigits: number) {
    return Math.pow(10, -fractionDigits);
}

/**
 * Format a number, rounded to `fractionDigits` decimal places, with any trailing zeroes removed.
 */
export function formatNumber(value: number | null | undefined, fractionDigits = 2) {
    const str = value?.toFixed(fractionDigits) ?? '';

    if (str.includes('.')) {
        return str.replace(/\.?0+$/, '');
    }

    return str;
}

export function getLinearGridDivs(divs: number, start: number, distance: number) {
    return Array.from({ length: divs - 1 }, (_, i) => start + ((i + 1) / divs) * distance);
}
