import type { Vector2d } from 'konva/lib/types';
import { getAbsoluteRotation, getBaseFacingRotation, rotateCoord } from '../coord';
import {
    type Arena,
    type ArrowObject,
    type BaseObject,
    type CircleZone,
    type ConeZone,
    type DrawObject,
    EnemyIconStyle,
    type EnemyObject,
    EnemyRingStyle,
    type ExaflareZone,
    type EyeObject,
    type Grid,
    GridType,
    type ImageObject,
    type LineStackZone,
    type LineZone,
    type MarkerObject,
    type MoveableObject,
    NO_TICKS,
    ObjectType,
    type PartyObject,
    type PolygonOrientation,
    type PolygonZone,
    ProximityStyle,
    type ProximityZone,
    type RadialGrid,
    type RectangleZone,
    type ResizeableObject,
    type RotateableObject,
    type Scene,
    type SceneObject,
    type SceneStep,
    type StackZone,
    type TextObject,
    type TextStyle,
    type Ticks,
    isArrow,
    isCircleZone,
    isConeZone,
    isDrawObject,
    isEnemy,
    isExaflareZone,
    isEye,
    isImageObject,
    isLineStackZone,
    isLineZone,
    isMarker,
    isMoveable,
    isParty,
    isPolygonZone,
    isProximityZone,
    isRectangleZone,
    isStackZone,
    isText,
} from '../scene';
import { DEFAULT_ENEMY_OPACITY, DEFAULT_IMAGE_OPACITY, DEFAULT_MARKER_OPACITY, DEFAULT_PARTY_OPACITY } from '../theme';
import { omit } from '../util';
import { vecAdd } from '../vector';
import { validateScene } from './validate';

export function upgradeScene(scene: Scene): Scene {
    const upgraded: Scene = {
        ...scene,
        steps: scene.steps.map((step) => upgradeStep(scene, step)),
        arena: upgradeArena(scene.arena),
    };

    validateScene(upgraded);
    return upgraded;
}

function upgradeStep(scene: Scene, step: SceneStep): SceneStep {
    return {
        ...step,
        objects: step.objects.map((obj) => upgradeObject(scene, obj)),
        ...(step.customArena && { customArena: upgradeArena(step.customArena) }),
    };
}

// ticks, backgroundImage, and backgroundOpacity were made required
type ArenaV1 = Omit<Arena, 'ticks' | 'backgroundImage' | 'backgroundOpacity'> & {
    readonly ticks?: Ticks;
    readonly backgroundImage?: string;
    readonly backgroundOpacity?: number;
};

function upgradeArena(arena: Arena | ArenaV1): Arena {
    return {
        ...arena,
        grid: ugpradeGrid(arena.grid),
        ticks: arena.ticks ?? NO_TICKS,
        backgroundImage: arena.backgroundImage ?? '',
        backgroundOpacity: arena.backgroundOpacity ?? 100,
    };
}

// startAngle was made required
type RadialGridV1 = Omit<RadialGrid, 'startAngle'> & {
    readonly startAngle: number;
};

type GridV1 = Grid | RadialGridV1;

function ugpradeGrid(grid: GridV1 | Grid): Grid {
    if (grid.type == GridType.Radial) {
        return {
            ...grid,
            startAngle: grid.startAngle ?? 0,
        };
    }

    return grid;
}

function upgradeObject(scene: Scene, object: SceneObject): SceneObject {
    // General upgrades
    object = upgradeBaseObject(object);

    if (isMoveable(object)) {
        object = upgradeMoveableObject(object);
    }

    // Type-specific upgrades
    if (isArrow(object)) {
        return upgradeArrow(scene, object);
    }

    if (isCircleZone(object)) {
        return upgradeCircle(object);
    }

    if (isConeZone(object)) {
        return upgradeCone(object);
    }

    if (isDrawObject(object)) {
        return upgradeDrawObject(object);
    }

    if (isEnemy(object)) {
        return upgradeEnemy(object);
    }

    if (isExaflareZone(object)) {
        return upgradeExaflareZone(object);
    }

    if (isEye(object)) {
        return upgradeEye(object);
    }

    if (isImageObject(object)) {
        return upgradeImageObject(object);
    }

    if (isLineZone(object) || isLineStackZone(object)) {
        return upgradeLineZone(scene, object);
    }

    if (isMarker(object)) {
        return upgradeMarker(object);
    }

    if (isPolygonZone(object)) {
        return upgradePolygon(object);
    }

    if (isParty(object)) {
        return upgradeParty(object);
    }

    if (isProximityZone(object)) {
        return upgradeProximityZone(object);
    }

    if (isRectangleZone(object)) {
        return upgradeRectangle(object);
    }

    if (isStackZone(object)) {
        return upgradeStackZone(object);
    }

    if (isText(object)) {
        return upgradeText(object);
    }

    return object;
}

// hide was made required
type BaseObjectV1 = Omit<BaseObject, 'hide'> & {
    readonly hide?: boolean;
};

function upgradeBaseObject<T extends BaseObject | BaseObjectV1>(object: T): T {
    return {
        ...object,
        hide: object.hide ?? false,
    };
}

// pinned was made required
type MoveableObjectV1 = Omit<MoveableObject, 'pinned'> & {
    readonly pinned?: boolean;
};

function upgradeMoveableObject<T extends MoveableObject | MoveableObjectV1>(object: T): T {
    return {
        ...object,
        pinned: object.pinned ?? false,
    };
}

// hollow was made required
type CircleZoneV1 = Omit<CircleZone, 'hollow'> & {
    readonly hollow?: boolean;
};

function upgradeCircle(object: CircleZone | CircleZoneV1): CircleZone {
    return {
        ...object,
        hollow: object.hollow ?? false,
    };
}

// hollow was made required
type ConeZoneV1 = Omit<ConeZone, 'hollow'> & {
    hollow?: boolean;
};

function upgradeCone(object: ConeZone | ConeZoneV1): ConeZone {
    return {
        ...object,
        hollow: object.hollow ?? false,
    };
}

// EnemyObject was changed from { rotation?: number }
// to { rotation: number, omniDirection: boolean, opacity: number }, then
// to { rotation: number, ring: EnemyRingStyle, opacity: number }
// The `icon: string` property (not configurable after creation) was also replaced with `icon: Enum`.
// rotateIcon was made required
type EnemyObjectV1 = Omit<EnemyObject, 'opacity' | 'rotation' | 'ring' | 'icon' | 'rotateIcon'> & {
    opacity?: number;
    rotation?: number;
    omniDirection?: boolean;
    ring?: EnemyRingStyle;
    icon: string | EnemyIconStyle;
    rotateIcon?: boolean;
};

function getRingStyle<T extends EnemyObjectV1>(object: T): EnemyRingStyle {
    if (object.rotation === undefined) {
        return EnemyRingStyle.NoDirection;
    }

    if ('omniDirection' in object && typeof object.omniDirection === 'boolean') {
        return object.omniDirection ? EnemyRingStyle.NoDirection : EnemyRingStyle.Directional;
    }

    return EnemyRingStyle.Directional;
}

function getEnemyIconStyle<T extends EnemyObjectV1>(object: T): EnemyIconStyle {
    switch (object.icon) {
        case EnemyIconStyle.NoIcon:
        case EnemyIconStyle.Small:
        case EnemyIconStyle.Medium:
        case EnemyIconStyle.Large:
            return object.icon;
        default:
            // While we could guess based on the icon url or even radius,
            // we should not randomly add extra elements to plans.
            return EnemyIconStyle.NoIcon;
    }
}

function upgradeEnemy(object: EnemyObject | EnemyObjectV1): EnemyObject {
    return {
        ...object,
        rotation: object.rotation ?? 0,
        ring: object.ring ?? getRingStyle(object),
        opacity: object.opacity ?? DEFAULT_ENEMY_OPACITY,
        icon: getEnemyIconStyle(object),
        rotateIcon: object.rotateIcon ?? false,
    };
}

// DrawObject was changed from { points: Vector2d[] }
// to { points: number[] }
type DrawObjectV1 = Omit<DrawObject, 'points'> & {
    readonly points: readonly Vector2d[];
};

function isDrawObjectV1(object: DrawObject | DrawObjectV1): object is DrawObjectV1 {
    return object.points.length > 0 && typeof object.points[0] === 'object';
}

function upgradeDrawObject(object: DrawObject | DrawObjectV1): DrawObject {
    if (isDrawObjectV1(object)) {
        const points: number[] = [];
        for (const point of object.points) {
            points.push(point.x, point.y);
        }

        return { ...object, points };
    }

    return object;
}

const DEPRECATED_IMAGE_PATTERNS = [
    /https:\/\/xivapi\.com\/i\/(\w+)\/(\w+)\.png/,
    /https:\/\/beta\.xivapi\.com\/api\/1\/.*\/(\w+)\/(\w+)\.tex\?format=png/,
];

// opacity property was added to ImageObject.
// Status icons from legacy XIVAPI did not support CORS and would not render.
// The beta XIVAPI is now broken and replaced by V2.
function upgradeImageObject<T extends ImageObject>(object: T): T {
    // Replace status icons from the XIVAPI V1 or beta APIs with ones from the V2 API.
    let image = object.image;

    for (const pattern of DEPRECATED_IMAGE_PATTERNS) {
        image = image.replace(pattern, (match, folder, name) => {
            return `https://v2.xivapi.com/api/asset/ui/icon/${folder}/${name}.tex?format=png`;
        });
    }

    return {
        opacity: DEFAULT_IMAGE_OPACITY,
        ...object,
        image,
    };
}

// spacing property was added to ExaflareZone
type ExaflareZoneV1 = Omit<ExaflareZone, 'spacing'> & {
    readonly spacing?: number;
};

function upgradeExaflareZone(object: ExaflareZone | ExaflareZoneV1): ExaflareZone {
    return {
        spacing: 60,
        ...object,
    };
}

// opacity property was added to MarkerObject
type MarkerObjectV1 = Omit<MarkerObject, 'opacity'> & {
    readonly opacity?: number;
};

function upgradeMarker(object: MarkerObject | MarkerObjectV1): MarkerObject {
    return {
        opacity: DEFAULT_MARKER_OPACITY,
        ...object,
    };
}

// opacity property was added to PartyObject
type PartyObjectV1 = Omit<PartyObject, 'opacity'> & {
    readonly opacity?: number;
};

function upgradeParty(object: PartyObject | PartyObjectV1): PartyObject {
    return {
        opacity: DEFAULT_PARTY_OPACITY,
        ...object,
    };
}

// stroke and style properties were added to TextObject
type TextObjectV1 = Omit<TextObject, 'stroke' | 'style'> & {
    readonly stroke?: string;
    readonly style?: TextStyle;
};

function upgradeText(object: TextObject | TextObjectV1): TextObject {
    return {
        stroke: '#40352c',
        style: 'outline',
        ...object,
    };
}

// orient property was added to PolygonZone
// hollow was made required
type PolygonZoneV1 = Omit<PolygonZone, 'orient' | 'hollow'> & {
    readonly orient?: PolygonOrientation;
    readonly hollow?: boolean;
};

function upgradePolygon(object: PolygonZone | PolygonZoneV1): PolygonZone {
    return {
        orient: 'point',
        ...object,
        hollow: object.hollow ?? false,
    };
}

// StackZone was split off from CircleZone
// count property was added
// multiHit and hollow were made required
type StackZoneV1 = Omit<StackZone, 'count' | 'hollow' | 'multiHit'> & {
    readonly count?: number;
    readonly hollow?: boolean;
    readonly multiHit?: boolean;
};

function upgradeStackZone(object: StackZone | StackZoneV1): StackZone {
    return {
        count: 1,
        ...object,
        hollow: object.hollow ?? false,
        multiHit: object.multiHit ?? false,
    };
}

// ObjectType.LineStack and ObjectType.LineKnockAway were changed from RectangleZone to LineZone
// Added support for changing hollow property, with ObjectType.LineStack's original rendering appearing as hollow.
type LineOrStackZoneV1 = Omit<RectangleZone, 'type'> & {
    readonly type: typeof ObjectType.LineStack | typeof ObjectType.LineKnockAway;
};

// hollow was made required
type LineZoneV2 = Omit<LineZone, 'hollow'> & {
    readonly hollow?: boolean;
};

// multiHit and hollow were made required
type LineStackZoneV2 = Omit<LineStackZone, 'multiHit' | 'hollow'> & {
    readonly multiHit?: boolean;
    readonly hollow?: boolean;
};

function isLineOrStackZoneV1(
    object: LineZone | LineStackZone | LineOrStackZoneV1 | LineZoneV2 | LineStackZoneV2,
): object is LineOrStackZoneV1 {
    return 'height' in object;
}

function upgradeLineZoneFromRect(
    scene: Scene,
    object: LineZone | LineStackZone | LineOrStackZoneV1 | LineZoneV2 | LineStackZoneV2,
): LineZone | LineStackZone | LineZoneV2 | LineStackZoneV2 {
    if (isLineOrStackZoneV1(object)) {
        // Stored as a rectangle. Convert to a line.
        return {
            ...convertResizableToLine(scene, object),
            hollow: object.type === ObjectType.LineStack,
        } as LineZoneV2 | LineStackZoneV2;
    }

    // Not stored as a rectangle. No upgrade needed.
    return object as LineZone | LineStackZone | LineZoneV2 | LineStackZoneV2;
}

function upgradeLineZone(
    scene: Scene,
    object: LineZone | LineStackZone | LineOrStackZoneV1 | LineStackZoneV2,
): LineZone | LineStackZone {
    const line = upgradeLineZoneFromRect(scene, object);

    // Cannot use isLineStackZone since V2 objects cannot map to SceneObject
    if (line.type === ObjectType.LineStack) {
        return {
            ...line,
            multiHit: line.multiHit ?? false,
            hollow: line.hollow ?? false,
        }; // LineStackZone
    }

    return {
        ...line,
        hollow: line.hollow ?? false,
    }; // LineZone
}

// Arrow used to be a fancy ZoneRectangle, but is now a fancy ZoneLine
type ArrowObjectV1 = Omit<RectangleZone, 'type'> & {
    readonly type: typeof ObjectType.Arrow;
    readonly arrowBegin?: boolean;
    readonly arrowEnd?: boolean;
};

// arrowBegin and arrowEnd were made required
type ArrowObjectV2 = Omit<ArrowObject, 'arrowBegin' | 'arrowEnd'> & {
    readonly arrowBegin?: boolean;
    readonly arrowEnd?: boolean;
};

function upgradeArrowV1(
    scene: Scene,
    object: ArrowObject | ArrowObjectV1 | ArrowObjectV2,
): ArrowObject | ArrowObjectV2 {
    if (!('height' in object)) {
        return object as ArrowObject | ArrowObjectV2;
    }

    // The old arrow was scaled from the default-length arrow including "extent" measures that used
    // the static stroke width, resulting in more deviation from the configured length the more it
    // was different from the default length. However since we're changing how arrows render anyway,
    // keeping the coordinates and length value intact is more likely to yield the desired (or
    // most-expected) outcome for users.

    // Alternative, more accurate to original appearance calculation:
    // const length = object.height + ((object.height - DEFAULT_ARROW_LENGTH) / DEFAULT_ARROW_LENGTH) * ARROW_STROKE_WIDTH;

    return convertResizableToLine(scene, object);
}

function upgradeArrow(scene: Scene, object: ArrowObject | ArrowObjectV1 | ArrowObjectV2): ArrowObject {
    const arrow = upgradeArrowV1(scene, object);

    return {
        ...arrow,
        arrowBegin: arrow.arrowBegin ?? false,
        arrowEnd: arrow.arrowEnd ?? false,
    };
}

/**
 * Calculate the new rotation an object should have to retain the same absolute rotation, after its origin
 * has been moved by the given offset.
 */
function updateRotation(scene: Scene, object: MoveableObject & RotateableObject, offset: Vector2d): number {
    if (object.facingId === undefined) {
        return object.rotation;
    }
    const originalBaseRotation = getBaseFacingRotation(scene, object);
    const newBaseRotation = getBaseFacingRotation(scene, { ...object, x: object.x + offset.x, y: object.y + offset.y });
    return object.rotation + (originalBaseRotation - newBaseRotation);
}

function convertResizableToLine<T extends ResizeableObject>(
    scene: Scene,
    object: T,
): Omit<T, 'height'> & { length: number } {
    const absoluteRotation = getAbsoluteRotation(scene, object);
    const length = object.height;
    const offset = rotateCoord({ x: 0, y: -length / 2 }, absoluteRotation);
    const pos = vecAdd(object, offset);

    return {
        ...omit(object, 'height'),
        ...pos,
        length,
        rotation: updateRotation(scene, object, offset),
    } as Omit<T, 'height'> & { length: number };
}

// rotation property was added to EyeObject
// hollow and invert were made required
type EyeObjectV1 = Omit<EyeObject, 'rotation' | 'hollow' | 'invert'> & {
    readonly rotation?: number;
    readonly hollow?: boolean;
    readonly invert?: boolean;
};

function upgradeEye(object: EyeObject | EyeObjectV1): EyeObject {
    return {
        rotation: 0,
        ...object,
        hollow: object.hollow ?? false,
        invert: object.invert ?? false,
    };
}

// ProximityZone was changed to be rotateable.
// iconProportion was added
// hollow, proximityStyle, and hideGradient were made required
type ProximityZoneV1 = Omit<
    ProximityZone,
    'rotation' | 'iconProportion' | 'hollow' | 'proximityStyle' | 'hideGradient'
> & {
    rotation?: number;
    iconProportion?: number;
    proximityStyle?: ProximityStyle;
    hideGradient?: boolean;
    hollow?: boolean;
};

function upgradeProximityZone(object: ProximityZone | ProximityZoneV1): ProximityZone {
    // Minimum target marker sizes for small zones were removed when adding the proportion setting.
    // Increase the default proportion to better match the original visuals.
    let defaultIconProportion = 15;
    // If the radius was small enough that the original icon display size would not be allowed
    // (since it would exceed the zone radius), prioritize rendering the icon at the original size
    // and hide the gradient background.
    let radiusOverride = object.radius;
    let hideGradientOverride = object.hideGradient;
    const proximityStyle = object.proximityStyle ?? ProximityStyle.Player;
    // If the proportion is already present, the changed visual effects at small sizes are already expected.
    if (object.iconProportion === undefined) {
        switch (proximityStyle) {
            case ProximityStyle.Ground:
                // The floor marker radius reached its min radius 15 when the object radius was 100
                // (and has 1:1 scaling)
                if (object.radius < 100) {
                    if (object.radius < 30) {
                        radiusOverride = 30;
                        hideGradientOverride = true;
                        defaultIconProportion = 50;
                    } else {
                        defaultIconProportion = Math.min(50, Math.round((15 / object.radius) * 100));
                    }
                }
                break;
            case ProximityStyle.Player:
                // The player marker radius reached its min radius 60 when the object radius was 200
                // (but the effective radius of the rendered arrows is 2x that of the floor marker,
                // so the reference radius is 30)
                if (object.radius < 200) {
                    if (object.radius < 60) {
                        radiusOverride = 60;
                        hideGradientOverride = true;
                        defaultIconProportion = 50;
                    } else {
                        defaultIconProportion = Math.min(50, Math.round((30 / object.radius) * 100));
                    }
                }
                break;
        }
    }
    return {
        rotation: 0,
        iconProportion: defaultIconProportion,
        ...object,
        proximityStyle,
        radius: radiusOverride,
        hideGradient: hideGradientOverride ?? false,
        hollow: object.hollow ?? false,
    };
}

// hollow was made required
type RectangleZoneV1 = Omit<RectangleZone, 'hollow'> & {
    hollow?: boolean;
};

function upgradeRectangle(object: RectangleZone | RectangleZoneV1): RectangleZone {
    return {
        ...object,
        hollow: object.hollow ?? false,
    };
}
