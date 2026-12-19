import type { Position } from './coord';
import type { Enum } from './util';

export const ArenaShape = {
    None: 'none',
    Rectangle: 'rectangle',
    Circle: 'circle',
} as const;
export type ArenaShape = Enum<typeof ArenaShape>;

export const GridType = {
    None: 'none',
    Rectangular: 'rectangle',
    Radial: 'radial',
    CustomRectangular: 'custom',
    CustomRadial: 'customRadial',
} as const;
export type GridType = Enum<typeof GridType>;

export const TickType = {
    None: 'none',
    Rectangular: 'rectangle',
    Radial: 'radial',
} as const;
export type TickType = Enum<typeof TickType>;

export const ObjectType = {
    Arc: 'arc',
    Arrow: 'arrow',
    Circle: 'circle',
    Cone: 'cone',
    Donut: 'donut',
    Draw: 'draw',
    Enemy: 'enemy',
    Exaflare: 'exaflare',
    Eye: 'eye',
    Icon: 'icon',
    Knockback: 'knockback',
    Line: 'line',
    LineKnockAway: 'lineKnockAway',
    LineKnockback: 'lineKnockback',
    LineStack: 'lineStack',
    Marker: 'marker',
    Party: 'party',
    Polygon: 'polygon',
    Proximity: 'proximity',
    Rect: 'rect',
    RightTriangle: 'rightTriangle',
    RotateCCW: 'rotateCCW',
    RotateCW: 'rotateCW',
    Stack: 'stack',
    Starburst: 'starburst',
    Tether: 'tether',
    Text: 'text',
    Tower: 'tower',
    Triangle: 'triangle',
} as const;
export type ObjectType = Enum<typeof ObjectType>;

export const FakeObjectType = {
    Undefined: '',
    Cursor: 'cursor',
};
export type FakeObjectType = Enum<typeof FakeObjectType>;

export interface BaseObject {
    readonly id: number;
    // A whole percentage (5-100)
    readonly opacity: number;
    readonly hide: boolean;
}

// Placeholder object for within a ObjectContext.
export interface UndefinedObject extends BaseObject {
    readonly type: typeof FakeObjectType.Undefined;
}

function makeObjectTest<T extends SceneObject>(...types: readonly ObjectType[]): (object: SceneObject) => object is T {
    return (object): object is T => types.includes(object.type);
}

export interface NoGrid {
    readonly type: typeof GridType.None;
}

export interface RectangularGrid {
    readonly type: typeof GridType.Rectangular;
    readonly rows: number;
    readonly columns: number;
}

export interface RadialGrid {
    readonly type: typeof GridType.Radial;
    readonly angularDivs: number;
    readonly radialDivs: number;
    readonly startAngle: number;
}

export interface CustomRectangularGrid {
    readonly type: typeof GridType.CustomRectangular;
    readonly rows: number[];
    readonly columns: number[];
}

export interface CustomRadialGrid {
    readonly type: typeof GridType.CustomRadial;
    readonly rings: number[];
    readonly spokes: number[];
}

export type Grid = NoGrid | RectangularGrid | RadialGrid | CustomRectangularGrid | CustomRadialGrid;

export interface NoTicks {
    readonly type: typeof TickType.None;
}

export interface RectangularTicks {
    readonly type: typeof TickType.Rectangular;
    readonly rows: number;
    readonly columns: number;
}

export interface RadialTicks {
    readonly type: typeof TickType.Radial;
    readonly majorStart: number;
    readonly majorCount: number;
    readonly minorStart: number;
    readonly minorCount: number;
}

export type Ticks = NoTicks | RectangularTicks | RadialTicks;

export interface Arena {
    readonly shape: ArenaShape;
    readonly width: number;
    readonly height: number;
    readonly padding: number;
    readonly grid: Grid;
    readonly ticks: Ticks;
    readonly backgroundImage: string;
    readonly backgroundOpacity: number;
}

export interface ArenaPreset {
    name: string;
    arena: Partial<Arena>;
    spoilerFreeName?: string;
    isSpoilerFree?: boolean;
}

export interface NamedObject {
    readonly name: string;
}

export interface ColoredObject {
    readonly color: string;
}

export interface HollowObject {
    readonly hollow: boolean;
}

export interface MoveableObject extends Position {
    readonly pinned: boolean;
}

export interface RotateableObject {
    readonly rotation: number;
    readonly facingId?: number;
}

export interface ResizeableObject extends MoveableObject, RotateableObject {
    readonly width: number;
    readonly height: number;
}

export interface RadiusObject extends MoveableObject {
    readonly radius: number;
}

export interface InnerRadiusObject {
    readonly innerRadius: number;
}

export interface ImageObject extends ResizeableObject {
    readonly image: string;
}

export interface StackCountObject {
    readonly count: number;
}

/**
 * Special object for treating the cursor location as a tether target.
 */
export interface FakeCursorObject extends MoveableObject, BaseObject {
    readonly type: typeof FakeObjectType.Cursor;
}

export function isFakeCursor(object: SceneObject | FakeCursorObject): object is FakeCursorObject {
    return object.type === FakeObjectType.Cursor;
}

export const MarkerShape = {
    Circle: 'circle',
    Square: 'square',
} as const;
export type MarkerShape = Enum<typeof MarkerShape>;

export interface MarkerObject extends NamedObject, ImageObject, ColoredObject, BaseObject {
    readonly type: typeof ObjectType.Marker;
    readonly shape: MarkerShape;
}
export const isMarker = makeObjectTest<MarkerObject>(ObjectType.Marker);

export interface ArrowObject extends LineProps, ColoredObject, BaseObject {
    readonly type: typeof ObjectType.Arrow;
    readonly arrowBegin: boolean;
    readonly arrowEnd: boolean;
}
export const isArrow = makeObjectTest<ArrowObject>(ObjectType.Arrow);

export const TextStyle = {
    Outline: 'outline',
    Shadow: 'shadow',
    Plain: 'plain',
} as const;
export type TextStyle = Enum<typeof TextStyle>;

export interface TextObject extends MoveableObject, RotateableObject, ColoredObject, BaseObject {
    readonly type: typeof ObjectType.Text;
    readonly text: string;
    readonly style: TextStyle;
    readonly stroke: string;
    readonly fontSize: number;
    readonly align: string;
}
export const isText = makeObjectTest<TextObject>(ObjectType.Text);

export type Marker = MarkerObject | ArrowObject | TextObject;

export interface IconObject extends ImageObject, NamedObject, BaseObject {
    readonly type: typeof ObjectType.Icon;
    readonly iconId?: number;
    readonly maxStacks?: number;
    readonly time?: number;
}
export const isIcon = makeObjectTest<IconObject>(ObjectType.Icon);

export interface PartyObject extends ImageObject, NamedObject, BaseObject {
    readonly type: typeof ObjectType.Party;
}
export const isParty = makeObjectTest<PartyObject>(ObjectType.Party);

export const EnemyRingStyle = {
    NoDirection: 'none',
    Directional: 'dir',
    Omnidirectional: 'omni',
    NoRing: 'empty',
} as const;
export type EnemyRingStyle = Enum<typeof EnemyRingStyle>;

export const EnemyIconStyle = {
    NoIcon: 'none',
    Small: 'small',
    Medium: 'medium',
    Large: 'large',
} as const;
export type EnemyIconStyle = Enum<typeof EnemyIconStyle>;

export function getEnemyIconUrl(style: EnemyIconStyle): string {
    switch (style) {
        case EnemyIconStyle.NoIcon:
            return '/actor/enemy_circle.png';
        case EnemyIconStyle.Small:
            return '/actor/enemy1.png';
        case EnemyIconStyle.Medium:
            return '/actor/enemy2.png';
        case EnemyIconStyle.Large:
            return '/actor/enemy3.png';
    }
}

export interface EnemyObject extends RadiusObject, RotateableObject, NamedObject, ColoredObject, BaseObject {
    readonly type: typeof ObjectType.Enemy;
    readonly icon: EnemyIconStyle;
    readonly ring: EnemyRingStyle;
    /** Whether the icon should rotate with the ring, or stay upright. */
    readonly rotateIcon: boolean;
}
export const isEnemy = makeObjectTest<EnemyObject>(ObjectType.Enemy);

export type Actor = PartyObject | EnemyObject;
export function isActor(object: SceneObject): object is Actor {
    return isParty(object) || isEnemy(object);
}

export interface CircleZone extends RadiusObject, ColoredObject, HollowObject, BaseObject {
    readonly type:
        | typeof ObjectType.Circle
        | typeof ObjectType.Knockback
        | typeof ObjectType.RotateCW
        | typeof ObjectType.RotateCCW;
}
export const isCircleZone = makeObjectTest<CircleZone>(
    ObjectType.Circle,
    ObjectType.Knockback,
    ObjectType.RotateCW,
    ObjectType.RotateCCW,
);

export const ProximityStyle = {
    Player: 'player',
    Ground: 'ground',
} as const;
export type ProximityStyle = Enum<typeof ProximityStyle>;

export interface ProximityZone extends RadiusObject, ColoredObject, HollowObject, BaseObject, RotateableObject {
    readonly type: typeof ObjectType.Proximity;
    // default: Player
    readonly proximityStyle: ProximityStyle;
    // A whole percentage, relative to the radius (5-50)
    readonly iconProportion: number;
    readonly hideGradient: boolean;
}
export const isProximityZone = makeObjectTest<ProximityZone>(ObjectType.Proximity);

export interface MultiHitObject {
    readonly multiHit: boolean;
}

export interface StackZone
    extends StackCountObject, RadiusObject, ColoredObject, HollowObject, BaseObject, MultiHitObject {
    readonly type: typeof ObjectType.Stack;
}
export const isStackZone = makeObjectTest<StackZone>(ObjectType.Stack);

export interface EyeObject extends RadiusObject, RotateableObject, ColoredObject, HollowObject, BaseObject {
    readonly type: typeof ObjectType.Eye;
    readonly invert: boolean;
}
export const isEye = makeObjectTest<EyeObject>(ObjectType.Eye);

export interface DonutZone extends RadiusObject, InnerRadiusObject, ColoredObject, BaseObject {
    readonly type: typeof ObjectType.Donut;
}
export const isDonutZone = makeObjectTest<DonutZone>(ObjectType.Donut);

export interface LineProps extends MoveableObject, ColoredObject, HollowObject, RotateableObject {
    readonly length: number;
    readonly width: number;
}

export interface LineZone extends LineProps, BaseObject {
    readonly type: typeof ObjectType.Line | typeof ObjectType.LineKnockAway;
}
export const isLineZone = makeObjectTest<LineZone>(ObjectType.Line, ObjectType.LineStack, ObjectType.LineKnockAway);

export interface LineStackZone extends LineProps, BaseObject, MultiHitObject {
    readonly type: typeof ObjectType.LineStack;
}
export const isLineStackZone = makeObjectTest<LineStackZone>(ObjectType.LineStack);

export interface ConeProps extends RadiusObject, ColoredObject, HollowObject, RotateableObject {
    readonly coneAngle: number;
}

export interface ConeZone extends ConeProps, BaseObject {
    readonly type: typeof ObjectType.Cone;
}
export const isConeZone = makeObjectTest<ConeZone>(ObjectType.Cone);

export interface ArcZone extends ConeProps, InnerRadiusObject, BaseObject {
    readonly type: typeof ObjectType.Arc;
}
export const isArcZone = makeObjectTest<ArcZone>(ObjectType.Arc);

export interface RectangleZone extends ResizeableObject, ColoredObject, HollowObject, BaseObject {
    readonly type:
        | typeof ObjectType.Rect
        | typeof ObjectType.LineKnockback
        | typeof ObjectType.Triangle
        | typeof ObjectType.RightTriangle;
}
export const isRectangleZone = makeObjectTest<RectangleZone>(
    ObjectType.Rect,
    ObjectType.LineKnockback,
    ObjectType.Triangle,
    ObjectType.RightTriangle,
);

export const PolygonOrientation = {
    Point: 'point',
    Side: 'side',
} as const;
export type PolygonOrientation = Enum<typeof PolygonOrientation>;

export interface PolygonZone extends RadiusObject, ColoredObject, HollowObject, RotateableObject, BaseObject {
    readonly type: typeof ObjectType.Polygon;
    readonly sides: number;
    readonly orient: PolygonOrientation;
}
export const isPolygonZone = makeObjectTest<PolygonZone>(ObjectType.Polygon);

export interface ExaflareZone extends RadiusObject, RotateableObject, ColoredObject, BaseObject {
    readonly type: typeof ObjectType.Exaflare;
    readonly length: number;
    readonly spacing: number;
}
export const isExaflareZone = makeObjectTest<ExaflareZone>(ObjectType.Exaflare);

export interface StarburstZone extends RadiusObject, RotateableObject, ColoredObject, BaseObject {
    readonly type: typeof ObjectType.Starburst;
    readonly spokes: number;
    readonly spokeWidth: number;
}
export const isStarburstZone = makeObjectTest<StarburstZone>(ObjectType.Starburst);

export interface TowerZone extends RadiusObject, ColoredObject, StackCountObject, BaseObject {
    readonly type: typeof ObjectType.Tower;
}
export const isTowerZone = makeObjectTest<TowerZone>(ObjectType.Tower);

export type Zone =
    | ArcZone
    | CircleZone
    | ConeZone
    | DonutZone
    | ExaflareZone
    | LineZone
    | LineStackZone
    | PolygonZone
    | ProximityZone
    | RectangleZone
    | StackZone
    | StarburstZone
    | TowerZone;
export function isZone(object: SceneObject): object is Zone {
    return (
        isArcZone(object) ||
        isCircleZone(object) ||
        isConeZone(object) ||
        isDonutZone(object) ||
        isExaflareZone(object) ||
        isLineZone(object) ||
        isLineStackZone(object) ||
        isPolygonZone(object) ||
        isProximityZone(object) ||
        isRectangleZone(object) ||
        isStackZone(object) ||
        isStarburstZone(object) ||
        isTowerZone(object)
    );
}

export const TetherType = {
    Line: 'line',
    Close: 'close',
    Far: 'far',
    MinusMinus: '--',
    PlusMinus: '+-',
    PlusPlus: '++',
} as const;
export type TetherType = Enum<typeof TetherType>;

export interface Tether extends BaseObject, ColoredObject {
    readonly type: typeof ObjectType.Tether;
    readonly tether: TetherType;
    readonly startId: number;
    readonly endId: number;
    readonly width: number;
}
export const isTether = makeObjectTest<Tether>(ObjectType.Tether);

export interface DrawObject extends ResizeableObject, RotateableObject, ColoredObject, BaseObject {
    readonly type: typeof ObjectType.Draw;
    readonly points: readonly number[];
    readonly brushSize: number;
}
export const isDrawObject = makeObjectTest<DrawObject>(ObjectType.Draw);

export function isNamed<T>(object: T): object is NamedObject & T {
    const obj = object as NamedObject & T;
    return obj && typeof obj.name === 'string';
}

export function isColored<T>(object: T): object is ColoredObject & T {
    const obj = object as ColoredObject & T;
    return obj && typeof obj.color === 'string';
}

export function isMoveable<T>(object: T): object is MoveableObject & T {
    const obj = object as MoveableObject & T;
    return obj && typeof obj.x === 'number' && typeof obj.y === 'number';
}

export function isRotateable<T>(object: T): object is RotateableObject & T {
    const obj = object as RotateableObject & T;
    return obj && typeof obj.rotation === 'number';
}

/**
 * Some RotateableObjects are conditionally rotateable, e.g. if any enemy has no
 * icon and the ring style can't be rotated, then there is no need to show
 * rotation controls.
 *
 * @returns Whether a RotateableObject can currently be rotated.
 */
export function isRotateAllowed(object: SceneObject & RotateableObject) {
    if (isEnemy(object)) {
        return object.icon !== EnemyIconStyle.NoIcon || object.ring !== EnemyRingStyle.NoDirection;
    }

    return true;
}

export function isResizable<T>(object: T): object is ResizeableObject & T {
    if (!isMoveable(object) || !isRotateable(object)) {
        return false;
    }

    const obj = object as ResizeableObject & T;
    return obj && typeof obj.width === 'number' && typeof obj.height === 'number';
}

export function hasLineProperties<T>(object: T): object is LineProps & T {
    const obj = object as LineProps & T;
    return obj && typeof obj.width === 'number' && typeof obj.length === 'number';
}

export function isRadiusObject<T>(object: T): object is RadiusObject & T {
    if (!isMoveable(object)) {
        return false;
    }

    const obj = object as RadiusObject & T;
    return obj && typeof obj.radius === 'number';
}

export function isInnerRadiusObject<T>(object: T): object is InnerRadiusObject & T {
    const obj = object as InnerRadiusObject & T;
    return obj && typeof obj.innerRadius === 'number';
}

export function isImageObject<T>(object: T): object is ImageObject & T {
    const obj = object as ImageObject & T;
    return obj && typeof obj.image === 'string';
}

export const supportsHollow = makeObjectTest<HollowObject & SceneObject>(
    ObjectType.Circle,
    ObjectType.RotateCW,
    ObjectType.RotateCCW,
    ObjectType.Cone,
    ObjectType.Arc,
    ObjectType.Line,
    ObjectType.LineStack,
    ObjectType.LineKnockAway,
    ObjectType.LineKnockback,
    ObjectType.Rect,
    ObjectType.Triangle,
    ObjectType.RightTriangle,
    ObjectType.Polygon,
);

export function supportsStackCount<T>(object: T): object is StackCountObject & T {
    const obj = object as StackCountObject & T;
    return obj && typeof obj.count === 'number';
}

// We can't use field type checks since the multi-hit argument is optional
export const supportsMultiHit = makeObjectTest<MultiHitObject & SceneObject>(ObjectType.Stack, ObjectType.LineStack);

export type SceneObject = Zone | Marker | Actor | IconObject | Tether | EyeObject | DrawObject;

export type SceneObjectWithoutId = Omit<SceneObject, 'id'> & { id?: number };

/**
 * The properties needed to define an object for a DropHandler: everything except
 * the ID and position.
 */
export type ObjectPrototype<T extends SceneObject> = Omit<T, 'id' | 'x' | 'y' | 'hide' | 'pinned'>;

export type SceneObjectPrototype = ObjectPrototype<SceneObject>;

export interface SceneStep {
    readonly objects: readonly SceneObject[];
    readonly customArena?: Arena;
}

export interface Scene {
    readonly nextId: number;
    readonly arena: Arena;
    readonly steps: SceneStep[];
}

export const NO_GRID: NoGrid = {
    type: GridType.None,
};

export const DEFAULT_RECT_GRID: RectangularGrid = {
    type: GridType.Rectangular,
    rows: 4,
    columns: 4,
};

export const DEFAULT_RADIAL_GRID: RadialGrid = {
    type: GridType.Radial,
    angularDivs: 8,
    radialDivs: 2,
    startAngle: 0,
};

export const DEFAULT_CUSTOM_RECT_GRID: CustomRectangularGrid = {
    type: GridType.CustomRectangular,
    rows: [-150, 0, 150],
    columns: [-150, 0, 150],
};

export const DEFAULT_CUSTOM_RADIAL_GRID: CustomRadialGrid = {
    type: GridType.CustomRadial,
    rings: [150, 450],
    spokes: [0, 45, 90, 135, 180, 225, 270, 315],
};

export const NO_TICKS: NoTicks = {
    type: TickType.None,
};

export const DEFAULT_RECT_TICKS: RectangularTicks = {
    type: TickType.Rectangular,
    rows: 20,
    columns: 20,
};

export const DEFAULT_RADIAL_TICKS: RadialTicks = {
    type: TickType.Radial,
    majorStart: 0,
    majorCount: 8,
    minorStart: 0,
    minorCount: 72,
};

export const DEFAULT_ARENA_PADDING = 120;

export const DEFAULT_ARENA: Arena = {
    shape: ArenaShape.Rectangle,
    width: 600,
    height: 600,
    padding: 120,
    grid: DEFAULT_RECT_GRID,
    ticks: NO_TICKS,
    backgroundImage: '',
    backgroundOpacity: 100,
};

export const DEFAULT_SCENE: Scene = {
    nextId: 1,
    arena: DEFAULT_ARENA,
    steps: [{ objects: [] }],
};
