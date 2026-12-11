export class SceneFileError extends Error {}

export function required<T>(obj: T, message: string): asserts obj {
    if (obj === undefined) {
        throw new SceneFileError(message);
    }
}

export type PbUnionCase<U extends { case: unknown }> = Exclude<U['case'], undefined>;
export type PbUnionValue<U extends { case: unknown; value?: unknown }, T extends PbUnionCase<U>> = (U & {
    case: T;
})['value'];

export type ExtractCase<T extends { case: unknown }, U extends T['case']> = Extract<T, { case: U }>;
export type ExtractType<T extends { type: unknown }, U extends T['type']> = Extract<T, { type: U }>;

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
