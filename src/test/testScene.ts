import {
    type ArcZone,
    type Arena,
    type ArrowObject,
    type CircleZone,
    type ConeZone,
    type DonutZone,
    type DrawObject,
    type EnemyObject,
    type ExaflareZone,
    type EyeObject,
    type IconObject,
    type LineStackZone,
    type LineZone,
    type MarkerObject,
    type PartyObject,
    type PolygonZone,
    type ProximityZone,
    type RectangleZone,
    type Scene,
    type StackZone,
    type StarburstZone,
    type Tether,
    type TextObject,
    type TowerZone,
} from '../scene';

const OBJECT_ARC: ArcZone = {
    type: 'arc',
    id: 1,
    opacity: 100,
    hide: true,
    color: '#111',
    coneAngle: 45,
    innerRadius: 50,
    radius: 70,
    rotation: 30,
    x: -20,
    y: -40,
};
const OBJECT_ARC_HOLLOW: ArcZone = {
    ...OBJECT_ARC,
    hollow: true,
};
const OBJECT_ARROW: ArrowObject = {
    type: 'arrow',
    id: 1,
    opacity: 95,
    color: '#123',
    length: 101,
    rotation: -15,
    width: 8,
    x: 0,
    y: 1,
    arrowBegin: true,
    arrowEnd: true,
};
const OBJECT_ARROW_NO_ARROWS: ArrowObject = {
    type: 'arrow',
    id: 1,
    opacity: 95,
    color: '#123',
    length: 101,
    rotation: -15,
    width: 8,
    x: 0,
    y: 1,
};
const OBJECT_CIRCLE: CircleZone = {
    type: 'circle',
    id: 1,
    opacity: 100,
    color: '#123456',
    radius: 40,
    x: 10,
    y: 20,
};
const OBJECT_CIRCLE_HOLLOW: CircleZone = {
    ...OBJECT_CIRCLE,
    hollow: true,
};
const OBJECT_CONE: ConeZone = {
    type: 'cone',
    id: 1,
    opacity: 100,
    color: 'white',
    coneAngle: 90,
    radius: 120,
    rotation: -41,
    x: -80,
    y: 200,
};
const OBJECT_CONE_HOLLOW: ConeZone = {
    ...OBJECT_CONE,
    hollow: true,
};
const OBJECT_DONUT: DonutZone = {
    type: 'donut',
    id: 1,
    opacity: 100,
    color: '',
    innerRadius: 80,
    radius: 300,
    x: 0,
    y: 0,
};
const OBJECT_DRAW: DrawObject = {
    type: 'draw',
    id: 1,
    opacity: 5,
    color: 'rgb(1, 2, 3)',
    brushSize: 10,
    width: 200,
    height: 200,
    points: [0, 1, 0.5, 0.5, 1, 1, 1, 0],
    rotation: 20,
    x: 40,
    y: 45,
};
const OBJECT_ENEMY_LARGE_DIR: EnemyObject = {
    type: 'enemy',
    id: 1,
    opacity: 100,
    color: 'red',
    icon: 'large',
    name: 'L',
    radius: 200,
    ring: 'dir',
    rotation: -90,
    x: 0,
    y: 0,
    rotateIcon: true,
};
const OBJECT_ENEMY_MEDIUM_OMNI: EnemyObject = {
    type: 'enemy',
    id: 1,
    opacity: 100,
    color: 'red',
    icon: 'medium',
    name: 'M',
    radius: 100,
    ring: 'omni',
    rotation: 0,
    x: 0,
    y: 0,
};
const OBJECT_ENEMY_SMALL_EMPTY: EnemyObject = {
    type: 'enemy',
    id: 1,
    opacity: 100,
    color: 'red',
    icon: 'small',
    name: 'S',
    radius: 30,
    ring: 'empty',
    rotation: 0,
    x: 0,
    y: 0,
};
const OBJECT_ENEMY_NONE_NONE: EnemyObject = {
    type: 'enemy',
    id: 1,
    opacity: 100,
    color: 'red',
    icon: 'none',
    name: 'N',
    radius: 30,
    ring: 'none',
    rotation: 0,
    x: 0,
    y: 0,
};
const OBJECT_EXAFLARE: ExaflareZone = {
    type: 'exaflare',
    id: 1,
    opacity: 100,
    color: '#fc972b',
    length: 4,
    radius: 40,
    rotation: 0,
    spacing: 50,
    x: -50,
    y: 32,
};
const OBJECT_EYE: EyeObject = {
    type: 'eye',
    id: 1,
    opacity: 100,
    color: 'red',
    radius: 25,
    rotation: 0,
    x: 0,
    y: 50,
};
const OBJECT_EYE_INVERT: EyeObject = {
    ...OBJECT_EYE,
    invert: true,
};
const OBJECT_ICON: IconObject = {
    type: 'icon',
    id: 1,
    opacity: 100,
    width: 32,
    height: 32,
    image: 'poison.png',
    name: 'Poison',
    rotation: 0,
    x: 10,
    y: -10,
};
const OBJECT_ICON_TIMED_STACKED: IconObject = {
    ...OBJECT_ICON,
    maxStacks: 16,
    time: 600,
};
const OBJECT_KNOCKBACK: CircleZone = {
    type: 'knockback',
    id: 1,
    opacity: 35,
    color: '#fc972b',
    radius: 100,
    x: 0,
    y: 0,
};
const OBJECT_LINE: LineZone = {
    type: 'line',
    id: 1,
    opacity: 35,
    color: '#fc972b',
    length: 400,
    rotation: 45,
    width: 50,
    x: 0,
    y: 0,
};
const OBJECT_LINE_HOLLOW: LineZone = {
    ...OBJECT_LINE,
    hollow: true,
};
const OBJECT_LINE_KNOCKAWAY: LineZone = {
    type: 'lineKnockAway',
    id: 1,
    opacity: 35,
    color: '#fc972b',
    length: 100,
    rotation: -270,
    width: 300,
    x: -300,
    y: 0,
};
const OBJECT_LINE_KNOCKAWAY_HOLLOW: LineZone = {
    ...OBJECT_LINE_KNOCKAWAY,
    hollow: true,
};
const OBJECT_LINE_KNOCKBACK: RectangleZone = {
    type: 'lineKnockback',
    id: 1,
    opacity: 35,
    color: '#fc972b',
    width: 150,
    height: 150,
    rotation: 0,
    x: 0,
    y: 150,
};
const OBJECT_LINE_KNOCKBACK_HOLLOW: RectangleZone = {
    ...OBJECT_LINE_KNOCKBACK,
    hollow: true,
};
const OBJECT_LINE_STACK: LineStackZone = {
    type: 'lineStack',
    id: 1,
    opacity: 35,
    color: '#fc972b',
    length: 600,
    rotation: 0,
    width: 80,
    x: 0,
    y: 0,
};
const OBJECT_LINE_STACK_HOLLOW: LineStackZone = {
    ...OBJECT_LINE_STACK,
    hollow: true,
};
const OBJECT_LINE_STACK_MULTI: LineStackZone = {
    ...OBJECT_LINE_STACK,
    multiHit: true,
};
const OBJECT_MARKER_CIRCLE: MarkerObject = {
    type: 'marker',
    id: 1,
    opacity: 100,
    color: 'red',
    width: 42,
    height: 42,
    image: 'marker_a.png',
    name: 'Waymark A',
    rotation: 0,
    shape: 'circle',
    x: 1,
    y: 2,
};
const OBJECT_MARKER_SQUARE: MarkerObject = {
    ...OBJECT_MARKER_CIRCLE,
    shape: 'square',
};
const OBJECT_PARTY: PartyObject = {
    type: 'party',
    id: 1,
    opacity: 100,
    width: 32,
    height: 32,
    image: 'any.png',
    name: 'Any player',
    rotation: 0,
    x: -123,
    y: -5,
};
const OBJECT_POLYGON_POINT: PolygonZone = {
    type: 'polygon',
    id: 1,
    opacity: 100,
    color: 'white',
    orient: 'point',
    radius: 100,
    rotation: -12,
    sides: 8,
    x: 5,
    y: 7,
};
const OBJECT_POLYGON_SIDE: PolygonZone = {
    ...OBJECT_POLYGON_POINT,
    orient: 'side',
};
const OBJECT_POLYGON_HOLLOW: PolygonZone = {
    ...OBJECT_POLYGON_POINT,
    hollow: true,
};
const OBJECT_PROXIMITY_PLAYER: ProximityZone = {
    type: 'proximity',
    id: 1,
    opacity: 50,
    color: 'red',
    iconProportion: 50,
    radius: 100,
    rotation: 0,
    x: 0,
    y: 0,
    proximityStyle: 'player',
};
const OBJECT_PROXIMITY_GROUND: ProximityZone = {
    ...OBJECT_PROXIMITY_PLAYER,
    proximityStyle: 'ground',
};
const OBJECT_PROXIMITY_HIDE_GRADIENT: ProximityZone = {
    ...OBJECT_PROXIMITY_PLAYER,
    hideGradient: true,
};
const OBJECT_PROXIMITY_HOLLOW: ProximityZone = {
    ...OBJECT_PROXIMITY_PLAYER,
    hollow: true,
};
const OBJECT_RECT: RectangleZone = {
    type: 'rect',
    id: 1,
    opacity: 20,
    color: 'black',
    width: 50,
    height: 50,
    rotation: 45,
    x: 150,
    y: -150,
};
const OBJECT_RECT_HOLLOW: RectangleZone = {
    ...OBJECT_RECT,
    hollow: true,
};
const OBJECT_RIGHT_TRIANGLE: RectangleZone = {
    type: 'rightTriangle',
    id: 1,
    opacity: 100,
    color: 'black',
    width: 100,
    height: 50,
    rotation: 90,
    x: 0,
    y: 0,
};
const OBJECT_RIGHT_TRIANGLE_HOLLOW: RectangleZone = {
    ...OBJECT_RIGHT_TRIANGLE,
    hollow: true,
};
const OBJECT_ROTATE_CCW: CircleZone = {
    type: 'rotateCCW',
    id: 1,
    opacity: 100,
    color: 'blue',
    radius: 50,
    x: 0,
    y: 0,
};
const OBJECT_ROTATE_CW: CircleZone = {
    type: 'rotateCW',
    id: 1,
    opacity: 100,
    color: 'orange',
    radius: 50,
    x: 0,
    y: 0,
};
const OBJECT_STACK: StackZone = {
    type: 'stack',
    id: 1,
    opacity: 100,
    color: 'white',
    count: 4,
    radius: 200,
    x: 0,
    y: 0,
};
const OBJECT_STACK_COUNT: StackZone = {
    ...OBJECT_STACK,
    count: 2,
};
const OBJECT_STACK_MULTI: StackZone = {
    ...OBJECT_STACK,
    multiHit: true,
};
const OBJECT_STARBURST: StarburstZone = {
    type: 'starburst',
    id: 1,
    opacity: 100,
    color: 'red',
    radius: 300,
    rotation: 15,
    spokes: 6,
    spokeWidth: 40,
    x: 0,
    y: 0,
};
const OBJECT_TETHER_LINE: Tether = {
    type: 'tether',
    id: 1,
    opacity: 100,
    color: 'blue',
    startId: 2,
    endId: 3,
    tether: 'line',
    width: 10,
};
const OBJECT_TETHER_CLOSE: Tether = {
    ...OBJECT_TETHER_LINE,
    tether: 'close',
};
const OBJECT_TETHER_FAR: Tether = {
    ...OBJECT_TETHER_LINE,
    tether: 'far',
};
const OBJECT_TETHER_MINUS_MINUS: Tether = {
    ...OBJECT_TETHER_LINE,
    tether: '--',
};
const OBJECT_TETHER_PLUS_MINUS: Tether = {
    ...OBJECT_TETHER_LINE,
    tether: '+-',
};
const OBJECT_TETHER_PLUS_PLUS: Tether = {
    ...OBJECT_TETHER_LINE,
    tether: '++',
};
const OBJECT_TEXT_OUTLINE: TextObject = {
    type: 'text',
    id: 1,
    opacity: 100,
    align: 'left',
    color: 'white',
    fontSize: 24,
    rotation: 0,
    stroke: 'black',
    style: 'outline',
    text: 'test',
    x: 0,
    y: 0,
};
const OBJECT_TEXT_SHADOW: TextObject = {
    ...OBJECT_TEXT_OUTLINE,
    style: 'shadow',
};
const OBJECT_TEXT_PLAIN: TextObject = {
    ...OBJECT_TEXT_OUTLINE,
    style: 'plain',
};
const OBJECT_TOWER: TowerZone = {
    type: 'tower',
    id: 1,
    opacity: 100,
    color: 'white',
    count: 3,
    radius: 50,
    x: 123,
    y: 456,
};
const OBJECT_TRIANGLE: RectangleZone = {
    type: 'triangle',
    id: 1,
    opacity: 100,
    color: 'black',
    width: 80,
    height: 100,
    rotation: 30,
    x: 0,
    y: 0,
};
const OBJECT_TRIANGLE_HOLLOW: RectangleZone = {
    ...OBJECT_TRIANGLE,
    hollow: true,
};
const OBJECT_EXTRAS: ConeZone = {
    ...OBJECT_CONE,
    hide: true,
    pinned: true,
    positionParentId: 2,
    facingId: 3,
};

const ARENA_CIRCLE: Arena = {
    shape: 'circle',
    width: 600,
    height: 600,
    padding: 120,
    backgroundImage: '/arena/o8.png',
    backgroundOpacity: 80,
    grid: {
        type: 'radial',
        angularDivs: 4,
        radialDivs: 5,
        startAngle: 45,
    },
    ticks: {
        type: 'radial',
        majorCount: 8,
        majorStart: 5,
        minorCount: 72,
        minorStart: 10,
    },
};
const ARENA_RECTANGLE: Arena = {
    shape: 'rectangle',
    width: 800,
    height: 720,
    padding: 0,
    grid: {
        type: 'rectangle',
        columns: 4,
        rows: 3,
    },
    ticks: {
        type: 'rectangle',
        columns: 10,
        rows: 8,
    },
};
const ARENA_NONE: Arena = {
    shape: 'none',
    width: 800,
    height: 820,
    padding: 20,
    grid: {
        type: 'none',
    },
    ticks: {
        type: 'none',
    },
};
const ARENA_CUSTOM: Arena = {
    shape: 'none',
    width: 600,
    height: 600,
    padding: 120,
    grid: {
        type: 'custom',
        columns: [-100, 0, 100],
        rows: [-200, 0, 200],
    },
};
const ARENA_CUSTOM_RADIAL: Arena = {
    shape: 'none',
    width: 600,
    height: 600,
    padding: 120,
    grid: {
        type: 'customRadial',
        rings: [20, 60, 100],
        spokes: [0, 120, 240],
    },
};

/**
 * A scene containing one of every object and arena type.
 *
 * This is not a renderable scene. Multiple objects have the same ID, and several objects
 * have invalid values such as parenting position to an object that doesn't exist.
 * It is intended only for testing round-trip conversions such as converting to/from
 * share links.
 */
export const TEST_SCENE: Scene = {
    nextId: 2,
    arena: ARENA_CIRCLE,
    steps: [
        {
            objects: [OBJECT_ARC, OBJECT_ARC_HOLLOW, OBJECT_ARROW, OBJECT_ARROW_NO_ARROWS],
        },
        {
            objects: [OBJECT_CIRCLE, OBJECT_CIRCLE_HOLLOW, OBJECT_CONE, OBJECT_CONE_HOLLOW],
            customArena: ARENA_RECTANGLE,
        },
        {
            objects: [OBJECT_DONUT, OBJECT_DRAW],
            customArena: ARENA_NONE,
        },
        {
            objects: [
                OBJECT_ENEMY_LARGE_DIR,
                OBJECT_ENEMY_MEDIUM_OMNI,
                OBJECT_ENEMY_SMALL_EMPTY,
                OBJECT_ENEMY_NONE_NONE,
                OBJECT_EXAFLARE,
                OBJECT_EYE,
                OBJECT_EYE_INVERT,
            ],
            customArena: ARENA_CUSTOM,
        },

        {
            objects: [OBJECT_ICON, OBJECT_ICON_TIMED_STACKED],
            customArena: ARENA_CUSTOM_RADIAL,
        },
        {
            objects: [OBJECT_KNOCKBACK],
        },
        {
            objects: [
                OBJECT_LINE,
                OBJECT_LINE_HOLLOW,
                OBJECT_LINE_KNOCKAWAY,
                OBJECT_LINE_KNOCKAWAY_HOLLOW,
                OBJECT_LINE_KNOCKBACK,
                OBJECT_LINE_KNOCKBACK_HOLLOW,
                OBJECT_LINE_STACK,
                OBJECT_LINE_STACK_HOLLOW,
                OBJECT_LINE_STACK_MULTI,
            ],
        },
        {
            objects: [OBJECT_MARKER_CIRCLE, OBJECT_MARKER_SQUARE],
        },
        {
            objects: [
                OBJECT_PARTY,
                OBJECT_POLYGON_POINT,
                OBJECT_POLYGON_SIDE,
                OBJECT_POLYGON_HOLLOW,
                OBJECT_PROXIMITY_GROUND,
                OBJECT_PROXIMITY_PLAYER,
                OBJECT_PROXIMITY_HIDE_GRADIENT,
                OBJECT_PROXIMITY_HOLLOW,
            ],
        },
        {
            objects: [
                OBJECT_RECT,
                OBJECT_RECT_HOLLOW,
                OBJECT_RIGHT_TRIANGLE,
                OBJECT_RIGHT_TRIANGLE_HOLLOW,
                OBJECT_ROTATE_CCW,
                OBJECT_ROTATE_CW,
            ],
        },
        {
            objects: [OBJECT_STACK, OBJECT_STACK_COUNT, OBJECT_STACK_MULTI, OBJECT_STARBURST],
        },
        {
            objects: [
                OBJECT_TETHER_CLOSE,
                OBJECT_TETHER_FAR,
                OBJECT_TETHER_LINE,
                OBJECT_TETHER_MINUS_MINUS,
                OBJECT_TETHER_PLUS_MINUS,
                OBJECT_TETHER_PLUS_PLUS,
                OBJECT_TEXT_OUTLINE,
                OBJECT_TEXT_PLAIN,
                OBJECT_TEXT_SHADOW,
                OBJECT_TOWER,
                OBJECT_TRIANGLE,
                OBJECT_TRIANGLE_HOLLOW,
            ],
        },
        {
            objects: [OBJECT_EXTRAS],
        },
    ],
};
