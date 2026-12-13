/**
 * Error thrown when serializing/deserializing a scene to/from protobuf.
 */
export class SceneFileError extends Error {}

/**
 * Throws a SceneFileError with the given message if obj is undefined.
 */
export function required<T>(obj: T, message: string): asserts obj {
    if (obj === undefined) {
        throw new SceneFileError(message);
    }
}

/**
 * Gets a list of cases from a protobuf generated union type.
 */
export type PbUnionCase<T extends { case: unknown }> = Exclude<T['case'], undefined>;

/**
 * Gets the value type for a given case of a protobuf generated union type.
 */
export type PbUnionValue<T extends { case: unknown; value?: unknown }, K extends PbUnionCase<T>> = (T & {
    case: K;
})['value'];

/**
 * Gets the `{ case: K, value: ? }` type from a protobuf generated union for a given case.
 */
export type ExtractCase<T extends { case: unknown }, K extends T['case']> = Extract<T, { case: K }>;

/**
 * Maps values of scene data enum type `E` to protobuf enum type `P`.
 */
export class EnumMap<E extends string | number, P extends number> {
    private map: Record<E, P>;

    constructor(map: Record<E, P>) {
        this.map = map;
    }

    toProto(value: E): P {
        return this.map[value];
    }

    fromProto(value: number): E | undefined;
    fromProto(value: number, defaultVal: E): E;
    fromProto(value: number, defaultVal: E | undefined = undefined): E | undefined {
        const entry = Object.entries(this.map).find(([, v]) => v == value);
        return (entry?.[0] as E | undefined) ?? defaultVal;
    }
}
