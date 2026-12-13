import type {
    BaseObject,
    ColoredObject,
    ConeProps,
    HollowObject,
    ImageObject,
    InnerRadiusObject,
    LineProps,
    MoveableObject,
    MultiHitObject,
    NamedObject,
    RadiusObject,
    ResizeableObject,
    RotateableObject,
    StackCountObject,
} from '../scene';

/**
 * Fields required in a protobuf message for an object implementing BaseObject
 */
export interface BaseProto {
    id: number;
    opacity: number;
    hide: boolean;
}

export function baseToProto(obj: BaseObject): BaseProto {
    return {
        id: obj.id,
        opacity: Math.round(obj.opacity),
        hide: obj.hide,
    };
}

export function baseFromProto(obj: BaseProto): BaseObject {
    return {
        id: obj.id,
        opacity: obj.opacity,
        hide: obj.hide,
    };
}

/**
 * Fields required in a protobuf message for an object implementing MoveableObject
 */
export interface MoveableProto {
    x: number;
    y: number;
    positionParentId?: number;
    pinned: boolean;
}

export function moveableToProto(obj: MoveableObject): MoveableProto {
    return {
        x: Math.round(obj.x),
        y: Math.round(obj.y),
        pinned: obj.pinned,
        positionParentId: obj.positionParentId,
    };
}

export function moveableFromProto(obj: MoveableProto): MoveableObject {
    return {
        x: obj.x,
        y: obj.y,
        pinned: obj.pinned,
        ...(obj.positionParentId !== undefined && { positionParentId: obj.positionParentId }),
    };
}

/**
 * Fields required in a protobuf message for an object implementing RotateableObject
 */
export interface RotateableProto {
    rotation: number;
    facingId?: number;
}

export function rotateableToProto(obj: RotateableObject): RotateableProto {
    return {
        rotation: obj.rotation,
        facingId: obj.facingId,
    };
}

export function rotateableFromProto(obj: RotateableProto): RotateableObject {
    return {
        rotation: obj.rotation,
        ...(obj.facingId !== undefined && { facingId: obj.facingId }),
    };
}

/**
 * Fields required in a protobuf message for an object implementing ResizableObject
 */
export interface ResizeableProto extends MoveableProto, RotateableProto {
    width: number;
    height: number;
}

export function resizeableToProto(obj: ResizeableObject): ResizeableProto {
    return {
        ...moveableToProto(obj),
        ...rotateableToProto(obj),
        width: Math.round(obj.width),
        height: Math.round(obj.height),
    };
}

export function resizeableFromProto(obj: ResizeableProto): ResizeableObject {
    return {
        ...moveableFromProto(obj),
        ...rotateableFromProto(obj),
        width: obj.width,
        height: obj.height,
    };
}

/**
 * Fields required in a protobuf message for an object implementing RadiusObject
 */
export interface RadiusProto extends MoveableProto {
    radius: number;
}

export function radiusToProto(obj: RadiusObject): RadiusProto {
    return {
        ...moveableToProto(obj),
        radius: Math.round(obj.radius),
    };
}

export function radiusFromProto(obj: RadiusProto): RadiusObject {
    return {
        ...moveableFromProto(obj),
        radius: obj.radius,
    };
}

/**
 * Fields required in a protobuf message for an object implementing InnerRadiusObject
 */
export interface InnerRadiusProto {
    innerRadius: number;
}

export function innerRadiusToProto(obj: InnerRadiusObject): InnerRadiusProto {
    return { innerRadius: Math.round(obj.innerRadius) };
}

export function innerRadiusFromProto(obj: InnerRadiusProto): InnerRadiusObject {
    return { innerRadius: obj.innerRadius };
}

/**
 * Fields required in a protobuf message for an object implementing ImageObject
 */
export interface ImageProto extends ResizeableProto {
    image: string;
}

export function imageToProto(obj: ImageObject): ImageProto {
    return {
        ...resizeableToProto(obj),
        image: obj.image,
    };
}

export function imageFromProto(obj: ImageProto): ImageObject {
    return {
        ...resizeableFromProto(obj),
        image: obj.image,
    };
}

/**
 * Fields required in a protobuf message for an object implementing ColoredObject
 */
export interface ColoredProto {
    color: string;
}

export function colorToProto(obj: ColoredObject): ColoredProto {
    return { color: obj.color };
}

export function colorFromProto(obj: ColoredProto): ColoredObject {
    return { color: obj.color };
}

export interface HollowProto {
    hollow: boolean;
}

/**
 * Fields required in a protobuf message for an object implementing HollowObject
 */
export function hollowToProto(obj: HollowObject): HollowProto {
    return { hollow: obj.hollow };
}

export function hollowFromProto(obj: HollowProto): HollowObject {
    return { hollow: obj.hollow };
}

/**
 * Fields required in a protobuf message for an object implementing NamedObject
 */
export interface NamedProto {
    name: string;
}

export function nameToProto(obj: NamedObject): NamedProto {
    return { name: obj.name };
}

export function nameFromProto(obj: NamedProto): NamedObject {
    return { name: obj.name };
}

/**
 * Fields required in a protobuf message for an object implementing StackCountObject
 */
export interface StackCountProto {
    count: number;
}

export function stackCountToProto(obj: StackCountObject): StackCountProto {
    return { count: obj.count };
}

export function stackCountFromProto(obj: StackCountProto): StackCountObject {
    return { count: obj.count };
}

/**
 * Fields required in a protobuf message for an object implementing MultiHitObject
 */
export interface MultiHitProto {
    multiHit: boolean;
}

export function multiHitToProto(obj: MultiHitObject): MultiHitProto {
    return { multiHit: obj.multiHit };
}

export function multiHitFromProto(obj: MultiHitProto): MultiHitObject {
    return { multiHit: obj.multiHit };
}

/**
 * Fields required in a protobuf message for an object implementing ConeProps
 */
export interface ConeProto extends MoveableProto, RotateableProto, RadiusProto, ColoredProto, HollowProto {
    coneAngle: number;
}

export function conePropsToProto(obj: ConeProps): ConeProto {
    return {
        ...radiusToProto(obj),
        ...rotateableToProto(obj),
        ...colorToProto(obj),
        ...hollowToProto(obj),
        coneAngle: obj.coneAngle,
    };
}

export function conePropsFromProto(obj: ConeProto): ConeProps {
    return {
        ...radiusFromProto(obj),
        ...rotateableFromProto(obj),
        ...colorFromProto(obj),
        ...hollowFromProto(obj),
        coneAngle: obj.coneAngle,
    };
}

/**
 * Fields required in a protobuf message for an object implementing LineProps
 */
export interface LineProto extends MoveableProto, RotateableProto, ColoredProto, HollowProto {
    length: number;
    width: number;
}

export function linePropsToProto(obj: LineProps): LineProto {
    return {
        ...moveableToProto(obj),
        ...rotateableToProto(obj),
        ...colorToProto(obj),
        ...hollowToProto(obj),
        length: Math.round(obj.length),
        width: Math.round(obj.width),
    };
}

export function linePropsFromProto(obj: LineProto): LineProps {
    return {
        ...moveableFromProto(obj),
        ...rotateableFromProto(obj),
        ...colorFromProto(obj),
        ...hollowFromProto(obj),
        length: obj.length,
        width: obj.width,
    };
}
