import { create } from '@bufbuild/protobuf';
import * as pb from '../gen/scene_pb';
import * as sc from '../scene';
import { ObjectType } from '../scene';
import {
    baseFromProto,
    baseToProto,
    colorFromProto,
    colorToProto,
    conePropsFromProto,
    conePropsToProto,
    hollowFromProto,
    hollowToProto,
    imageFromProto,
    imageToProto,
    innerRadiusFromProto,
    innerRadiusToProto,
    linePropsFromProto,
    linePropsToProto,
    moveableFromProto,
    moveableToProto,
    multiHitFromProto,
    multiHitToProto,
    nameFromProto,
    nameToProto,
    radiusFromProto,
    radiusToProto,
    resizeableFromProto,
    resizeableToProto,
    rotateableFromProto,
    rotateableToProto,
    stackCountFromProto,
    stackCountToProto,
} from './partial';
import {
    EnumMap,
    required,
    SceneFileError,
    type ExtractCase,
    type ExtractType,
    type PbUnionCase,
    type PbUnionValue,
} from './util';

export function objectToProto(obj: sc.SceneObject): pb.SceneObject {
    const converter = (objectToProtoMap as ToProtoMapGeneric)[obj.type];

    if (converter === undefined) {
        throw new SceneFileError(`Unsupported object type: ${obj.type}`);
    }

    return converter(obj);
}

export function objectFromProto(obj: pb.SceneObject): sc.SceneObject {
    required(obj, 'Object is missing');

    if (obj.type.case === undefined) {
        throw new SceneFileError('Unknown object type');
    }

    const converter = (objectFromProtoMap as FromProtoMapGeneric)[obj.type.case];
    return converter(obj.type);
}

type ObjectUnion = pb.SceneObject['type'];
type ObjectUnionCase = PbUnionCase<ObjectUnion>;
type ObjectUnionValue<T extends ObjectUnionCase> = PbUnionValue<ObjectUnion, T>;

type ToProtoConverter<T extends ObjectType, U = ExtractType<sc.SceneObject, T>> = (obj: U) => pb.SceneObject;
type ToProtoMap = {
    [T in ObjectType]: ToProtoConverter<T> | undefined;
};
type ToProtoMapGeneric = Record<ObjectType, (obj: sc.SceneObject) => pb.SceneObject>;

type FromProtoConverter<T extends ObjectUnionCase, U = ExtractCase<ObjectUnion, T>> = (obj: U) => sc.SceneObject;
type FromProtoMap = {
    [T in ObjectUnionCase]: FromProtoConverter<T>;
};
type FromProtoMapGeneric = Record<ObjectUnionCase, (obj: ObjectUnion) => sc.SceneObject>;

const objectToProtoMap: ToProtoMap = {
    [ObjectType.Undefined]: undefined,
    [ObjectType.Arc]: (obj) => createObject(obj, 'arc', arcToProto),
    [ObjectType.Arrow]: (obj) => createObject(obj, 'arrow', arrowToProto),
    [ObjectType.Circle]: (obj) => createObject(obj, 'circle', circleToProto),
    [ObjectType.Cone]: (obj) => createObject(obj, 'cone', coneToProto),
    [ObjectType.Cursor]: undefined,
    [ObjectType.Donut]: (obj) => createObject(obj, 'donut', donutToProto),
    [ObjectType.Draw]: (obj) => createObject(obj, 'draw', drawToProto),
    [ObjectType.Enemy]: (obj) => createObject(obj, 'enemy', enemyToProto),
    [ObjectType.Exaflare]: (obj) => createObject(obj, 'exaflare', exaflareToProto),
    [ObjectType.Eye]: (obj) => createObject(obj, 'eye', eyeToProto),
    [ObjectType.Icon]: (obj) => createObject(obj, 'icon', iconToProto),
    [ObjectType.Knockback]: (obj) => createObject(obj, 'knockback', knockbackToProto),
    [ObjectType.Line]: (obj) => createObject(obj, 'line', lineToProto),
    [ObjectType.LineKnockAway]: (obj) => createObject(obj, 'lineKnockAway', lineKnockAwayToProto),
    [ObjectType.LineKnockback]: (obj) => createObject(obj, 'lineKnockback', lineKnockbackToProto),
    [ObjectType.LineStack]: (obj) => createObject(obj, 'lineStack', lineStackToProto),
    [ObjectType.Marker]: (obj) => createObject(obj, 'marker', markerToProto),
    [ObjectType.Party]: (obj) => createObject(obj, 'party', partyToProto),
    [ObjectType.Polygon]: (obj) => createObject(obj, 'polygon', polygonToProto),
    [ObjectType.Proximity]: (obj) => createObject(obj, 'proximity', proximityToProto),
    [ObjectType.Rect]: (obj) => createObject(obj, 'rect', rectangleToProto),
    [ObjectType.RightTriangle]: (obj) => createObject(obj, 'rightTriangle', rightTriangleToProto),
    [ObjectType.RotateCCW]: (obj) => createObject(obj, 'rotateCcw', rotateCcwToProto),
    [ObjectType.RotateCW]: (obj) => createObject(obj, 'rotateCw', rotateCwToProto),
    [ObjectType.Stack]: (obj) => createObject(obj, 'stack', stackToProto),
    [ObjectType.Starburst]: (obj) => createObject(obj, 'starburst', starburstToProto),
    [ObjectType.Tether]: (obj) => createObject(obj, 'tether', tetherToProto),
    [ObjectType.Text]: (obj) => createObject(obj, 'text', textToProto),
    [ObjectType.Tower]: (obj) => createObject(obj, 'tower', towerToProto),
    [ObjectType.Triangle]: (obj) => createObject(obj, 'triangle', triangleToProto),
};

const objectFromProtoMap: FromProtoMap = {
    arc: (obj) => arcFromProto(obj.value),
    arrow: (obj) => arrowFromProto(obj.value),
    circle: (obj) => circleFromProto(obj.value),
    cone: (obj) => coneFromProto(obj.value),
    donut: (obj) => donutFromProto(obj.value),
    draw: (obj) => drawFromProto(obj.value),
    enemy: (obj) => enemyFromProto(obj.value),
    exaflare: (obj) => exaflareFromProto(obj.value),
    eye: (obj) => eyeFromProto(obj.value),
    icon: (obj) => iconFromProto(obj.value),
    knockback: (obj) => knockbackFromProto(obj.value),
    line: (obj) => lineFromProto(obj.value),
    lineKnockAway: (obj) => lineKnockAwayFromProto(obj.value),
    lineKnockback: (obj) => lineKnockbackFromProto(obj.value),
    lineStack: (obj) => lineStackFromProto(obj.value),
    marker: (obj) => markerFromProto(obj.value),
    party: (obj) => partyFromProto(obj.value),
    polygon: (obj) => polygonFromProto(obj.value),
    proximity: (obj) => proximityFromProto(obj.value),
    rect: (obj) => rectangleFromProto(obj.value),
    rightTriangle: (obj) => rightTriangleFromProto(obj.value),
    rotateCcw: (obj) => rotateCcwFromProto(obj.value),
    rotateCw: (obj) => rotateCwFromProto(obj.value),
    stack: (obj) => stackFromProto(obj.value),
    starburst: (obj) => starburstFromProto(obj.value),
    tether: (obj) => tetherFromProto(obj.value),
    text: (obj) => textFromProto(obj.value),
    tower: (obj) => towerFromProto(obj.value),
    triangle: (obj) => triangleFromProto(obj.value),
};

function createObject<T extends sc.SceneObject, C extends ObjectUnionCase>(
    obj: T | sc.UnknownObject,
    type: C,
    convert: (obj: T) => ObjectUnionValue<C>,
): pb.SceneObject {
    return create(pb.SceneObjectSchema, {
        type: {
            case: type,
            value: convert(obj as T),
        } as ObjectUnion,
    });
}

function arcToProto(obj: sc.ArcZone): pb.Arc {
    return create(pb.ArcSchema, {
        ...baseToProto(obj),
        ...conePropsToProto(obj),
        ...innerRadiusToProto(obj),
    });
}
function arcFromProto(obj: pb.Arc): sc.ArcZone {
    return {
        type: sc.ObjectType.Arc,
        ...baseFromProto(obj),
        ...conePropsFromProto(obj),
        ...innerRadiusFromProto(obj),
    };
}

function arrowToProto(obj: sc.ArrowObject): pb.Arrow {
    return create(pb.ArrowSchema, {
        ...baseToProto(obj),
        ...linePropsToProto(obj),
        arrowBegin: obj.arrowBegin ?? false,
        arrowEnd: obj.arrowEnd ?? false,
    });
}
function arrowFromProto(obj: pb.Arrow): sc.ArrowObject {
    return {
        type: sc.ObjectType.Arrow,
        ...baseFromProto(obj),
        ...linePropsFromProto(obj),
        ...(obj.arrowBegin && { arrowBegin: true }),
        ...(obj.arrowEnd && { arrowEnd: true }),
    };
}

function circleToProto(obj: sc.CircleZone): pb.Circle {
    return create(pb.CircleSchema, {
        ...baseToProto(obj),
        ...radiusToProto(obj),
        ...colorToProto(obj),
        ...hollowToProto(obj),
    });
}
function circleFromProto(obj: pb.Circle): sc.CircleZone {
    return {
        type: sc.ObjectType.Circle,
        ...baseFromProto(obj),
        ...radiusFromProto(obj),
        ...colorFromProto(obj),
        ...hollowFromProto(obj),
    };
}

function coneToProto(obj: sc.ConeZone): pb.Cone {
    return create(pb.ConeSchema, {
        ...baseToProto(obj),
        ...conePropsToProto(obj),
    });
}
function coneFromProto(obj: pb.Cone): sc.ConeZone {
    return {
        type: sc.ObjectType.Cone,
        ...baseFromProto(obj),
        ...conePropsFromProto(obj),
    };
}

function donutToProto(obj: sc.DonutZone): pb.Donut {
    return create(pb.DonutSchema, {
        ...baseToProto(obj),
        ...radiusToProto(obj),
        ...innerRadiusToProto(obj),
        ...colorToProto(obj),
    });
}
function donutFromProto(obj: pb.Donut): sc.DonutZone {
    return {
        type: sc.ObjectType.Donut,
        ...baseFromProto(obj),
        ...radiusFromProto(obj),
        ...innerRadiusFromProto(obj),
        ...colorFromProto(obj),
    };
}

function drawToProto(obj: sc.DrawObject): pb.Draw {
    return create(pb.DrawSchema, {
        ...baseToProto(obj),
        ...resizeableToProto(obj),
        ...rotateableToProto(obj),
        ...colorToProto(obj),
        points: [...obj.points],
        brushSize: Math.round(obj.brushSize),
    });
}
function drawFromProto(obj: pb.Draw): sc.DrawObject {
    return {
        type: sc.ObjectType.Draw,
        ...baseFromProto(obj),
        ...resizeableFromProto(obj),
        ...rotateableFromProto(obj),
        ...colorFromProto(obj),
        points: obj.points,
        brushSize: obj.brushSize,
    };
}

const enemyIconMap = new EnumMap({
    [sc.EnemyIconStyle.NoIcon]: pb.EnemyIcon.NONE,
    [sc.EnemyIconStyle.Small]: pb.EnemyIcon.SMALL,
    [sc.EnemyIconStyle.Medium]: pb.EnemyIcon.MEDIUM,
    [sc.EnemyIconStyle.Large]: pb.EnemyIcon.LARGE,
});

const enemyRingMap = new EnumMap({
    [sc.EnemyRingStyle.NoDirection]: pb.EnemyRing.NO_DIRECTION,
    [sc.EnemyRingStyle.Directional]: pb.EnemyRing.DIRECTIONAL,
    [sc.EnemyRingStyle.Omnidirectional]: pb.EnemyRing.OMNIDIRECTIONAL,
    [sc.EnemyRingStyle.NoRing]: pb.EnemyRing.NO_RING,
});

function enemyToProto(obj: sc.EnemyObject): pb.Enemy {
    return create(pb.EnemySchema, {
        ...baseToProto(obj),
        ...radiusToProto(obj),
        ...rotateableToProto(obj),
        ...nameToProto(obj),
        ...colorToProto(obj),
        icon: enemyIconMap.toProto(obj.icon),
        ring: enemyRingMap.toProto(obj.ring),
        rotateIcon: obj.rotateIcon ?? false,
    });
}
function enemyFromProto(obj: pb.Enemy): sc.EnemyObject {
    return {
        type: sc.ObjectType.Enemy,
        ...baseFromProto(obj),
        ...radiusFromProto(obj),
        ...rotateableFromProto(obj),
        ...nameFromProto(obj),
        ...colorFromProto(obj),
        icon: enemyIconMap.fromProto(obj.icon, sc.EnemyIconStyle.NoIcon),
        ring: enemyRingMap.fromProto(obj.ring, sc.EnemyRingStyle.NoDirection),
        ...(obj.rotateIcon && { rotateIcon: true }),
    };
}

function exaflareToProto(obj: sc.ExaflareZone): pb.Exaflare {
    return create(pb.ExaflareSchema, {
        ...baseToProto(obj),
        ...radiusToProto(obj),
        ...rotateableToProto(obj),
        ...colorToProto(obj),
        length: Math.round(obj.length),
        spacing: Math.round(obj.spacing),
    });
}
function exaflareFromProto(obj: pb.Exaflare): sc.ExaflareZone {
    return {
        type: sc.ObjectType.Exaflare,
        ...baseFromProto(obj),
        ...radiusFromProto(obj),
        ...rotateableFromProto(obj),
        ...colorFromProto(obj),
        length: obj.length,
        spacing: obj.spacing,
    };
}

function eyeToProto(obj: sc.EyeObject): pb.Eye {
    return create(pb.EyeSchema, {
        ...baseToProto(obj),
        ...radiusToProto(obj),
        ...rotateableToProto(obj),
        ...colorToProto(obj),
        ...hollowToProto(obj),
        invert: obj.invert ?? false,
    });
}
function eyeFromProto(obj: pb.Eye): sc.EyeObject {
    return {
        type: sc.ObjectType.Eye,
        ...baseFromProto(obj),
        ...radiusFromProto(obj),
        ...rotateableFromProto(obj),
        ...colorFromProto(obj),
        ...hollowFromProto(obj),
        ...(obj.invert && { invert: true }),
    };
}

function iconToProto(obj: sc.IconObject): pb.Icon {
    return create(pb.IconSchema, {
        ...baseToProto(obj),
        ...imageToProto(obj),
        ...nameToProto(obj),
        iconId: obj.iconId,
        maxStacks: obj.maxStacks ? Math.round(obj.maxStacks) : undefined,
        time: obj.time ? Math.round(obj.time) : undefined,
    });
}
function iconFromProto(obj: pb.Icon): sc.IconObject {
    return {
        type: sc.ObjectType.Icon,
        ...baseFromProto(obj),
        ...imageFromProto(obj),
        ...nameFromProto(obj),
        ...(obj.iconId !== undefined && { iconId: obj.iconId }),
        ...(obj.maxStacks !== undefined && { maxStacks: obj.maxStacks }),
        ...(obj.time !== undefined && { time: obj.time }),
    };
}

function knockbackToProto(obj: sc.CircleZone): pb.Knockback {
    return create(pb.KnockbackSchema, {
        ...baseToProto(obj),
        ...radiusToProto(obj),
        ...colorToProto(obj),
        ...hollowToProto(obj),
    });
}
function knockbackFromProto(obj: pb.Knockback): sc.CircleZone {
    return {
        type: sc.ObjectType.Knockback,
        ...baseFromProto(obj),
        ...radiusFromProto(obj),
        ...colorFromProto(obj),
        ...hollowFromProto(obj),
    };
}

function lineToProto(obj: sc.LineZone): pb.Line {
    return create(pb.LineSchema, {
        ...baseToProto(obj),
        ...linePropsToProto(obj),
    });
}
function lineFromProto(obj: pb.Line): sc.LineZone {
    return {
        type: sc.ObjectType.Line,
        ...baseFromProto(obj),
        ...linePropsFromProto(obj),
    };
}

function lineKnockAwayToProto(obj: sc.LineZone): pb.LineKnockAway {
    return create(pb.LineKnockAwaySchema, {
        ...baseToProto(obj),
        ...linePropsToProto(obj),
    });
}
function lineKnockAwayFromProto(obj: pb.LineKnockAway): sc.LineZone {
    return {
        type: sc.ObjectType.LineKnockAway,
        ...baseFromProto(obj),
        ...linePropsFromProto(obj),
    };
}

function lineKnockbackToProto(obj: sc.RectangleZone): pb.LineKnockback {
    return create(pb.LineKnockbackSchema, {
        ...baseToProto(obj),
        ...resizeableToProto(obj),
        ...colorToProto(obj),
        ...hollowToProto(obj),
    });
}
function lineKnockbackFromProto(obj: pb.LineKnockback): sc.RectangleZone {
    return {
        type: sc.ObjectType.LineKnockback,
        ...baseFromProto(obj),
        ...resizeableFromProto(obj),
        ...colorFromProto(obj),
        ...hollowFromProto(obj),
    };
}

function lineStackToProto(obj: sc.LineStackZone): pb.LineStack {
    return create(pb.LineStackSchema, {
        ...baseToProto(obj),
        ...linePropsToProto(obj),
        ...multiHitToProto(obj),
    });
}
function lineStackFromProto(obj: pb.LineStack): sc.LineStackZone {
    return {
        type: sc.ObjectType.LineStack,
        ...baseFromProto(obj),
        ...linePropsFromProto(obj),
        ...multiHitFromProto(obj),
    };
}

const markerShapeMap = new EnumMap({
    [sc.MarkerShape.Circle]: pb.MarkerShape.CIRCLE,
    [sc.MarkerShape.Square]: pb.MarkerShape.SQUARE,
});

function markerToProto(obj: sc.MarkerObject): pb.Marker {
    return create(pb.MarkerSchema, {
        ...baseToProto(obj),
        ...imageToProto(obj),
        ...colorToProto(obj),
        ...nameToProto(obj),
        shape: markerShapeMap.toProto(obj.shape),
    });
}
function markerFromProto(obj: pb.Marker): sc.MarkerObject {
    return {
        type: sc.ObjectType.Marker,
        ...baseFromProto(obj),
        ...imageFromProto(obj),
        ...colorFromProto(obj),
        ...nameFromProto(obj),
        shape: markerShapeMap.fromProto(obj.shape, sc.MarkerShape.Circle),
    };
}

function partyToProto(obj: sc.PartyObject): pb.Party {
    return create(pb.PartySchema, {
        ...baseToProto(obj),
        ...imageToProto(obj),
        ...nameToProto(obj),
    });
}
function partyFromProto(obj: pb.Party): sc.PartyObject {
    return {
        type: sc.ObjectType.Party,
        ...baseFromProto(obj),
        ...imageFromProto(obj),
        ...nameFromProto(obj),
    };
}

const polygonOrientationMap = new EnumMap({
    [sc.PolygonOrientation.Point]: pb.PolygonOrientation.POINT,
    [sc.PolygonOrientation.Side]: pb.PolygonOrientation.SIDE,
});

function polygonToProto(obj: sc.PolygonZone): pb.Polygon {
    return create(pb.PolygonSchema, {
        ...baseToProto(obj),
        ...radiusToProto(obj),
        ...rotateableToProto(obj),
        ...colorToProto(obj),
        ...hollowToProto(obj),
        sides: Math.round(obj.sides),
        orient: polygonOrientationMap.toProto(obj.orient),
    });
}
function polygonFromProto(obj: pb.Polygon): sc.PolygonZone {
    return {
        type: sc.ObjectType.Polygon,
        ...baseFromProto(obj),
        ...radiusFromProto(obj),
        ...rotateableFromProto(obj),
        ...colorFromProto(obj),
        ...hollowFromProto(obj),
        sides: obj.sides,
        orient: polygonOrientationMap.fromProto(obj.orient, sc.PolygonOrientation.Point),
    };
}

const proximityStyleMap = new EnumMap({
    [sc.ProximityStyle.Player]: pb.ProximityStyle.PLAYER,
    [sc.ProximityStyle.Ground]: pb.ProximityStyle.GROUND,
});

function proximityToProto(obj: sc.ProximityZone): pb.Proximity {
    return create(pb.ProximitySchema, {
        ...baseToProto(obj),
        ...radiusToProto(obj),
        ...rotateableToProto(obj),
        ...colorToProto(obj),
        ...hollowToProto(obj),
        proximityStyle: obj.proximityStyle ? proximityStyleMap.toProto(obj.proximityStyle) : pb.ProximityStyle.PLAYER,
        iconProportion: Math.round(obj.iconProportion),
        hideGradient: obj.hideGradient ?? false,
    });
}
function proximityFromProto(obj: pb.Proximity): sc.ProximityZone {
    return {
        type: sc.ObjectType.Proximity,
        ...baseFromProto(obj),
        ...radiusFromProto(obj),
        ...rotateableFromProto(obj),
        ...colorFromProto(obj),
        ...hollowFromProto(obj),
        proximityStyle: proximityStyleMap.fromProto(obj.proximityStyle, sc.ProximityStyle.Player),
        iconProportion: obj.iconProportion,
        ...(obj.hideGradient && { hideGradient: true }),
    };
}

function rectangleToProto(obj: sc.RectangleZone): pb.Rectangle {
    return create(pb.RectangleSchema, {
        ...baseToProto(obj),
        ...resizeableToProto(obj),
        ...colorToProto(obj),
        ...hollowToProto(obj),
    });
}
function rectangleFromProto(obj: pb.Rectangle): sc.RectangleZone {
    return {
        type: sc.ObjectType.Rect,
        ...baseFromProto(obj),
        ...resizeableFromProto(obj),
        ...colorFromProto(obj),
        ...hollowFromProto(obj),
    };
}

function rightTriangleToProto(obj: sc.RectangleZone): pb.RightTriangle {
    return create(pb.RightTriangleSchema, {
        ...baseToProto(obj),
        ...resizeableToProto(obj),
        ...colorToProto(obj),
        ...hollowToProto(obj),
    });
}
function rightTriangleFromProto(obj: pb.RightTriangle): sc.RectangleZone {
    return {
        type: sc.ObjectType.RightTriangle,
        ...baseFromProto(obj),
        ...resizeableFromProto(obj),
        ...colorFromProto(obj),
        ...hollowFromProto(obj),
    };
}

function rotateCcwToProto(obj: sc.CircleZone): pb.Rotate {
    return create(pb.RotateSchema, {
        ...baseToProto(obj),
        ...radiusToProto(obj),
        ...colorToProto(obj),
        ...hollowToProto(obj),
        direction: pb.RotateDirection.CCW,
    });
}
function rotateCcwFromProto(obj: pb.Rotate): sc.CircleZone {
    return {
        type: sc.ObjectType.RotateCCW,
        ...baseFromProto(obj),
        ...radiusFromProto(obj),
        ...colorFromProto(obj),
        ...hollowFromProto(obj),
    };
}

function rotateCwToProto(obj: sc.CircleZone): pb.Rotate {
    return create(pb.RotateSchema, {
        ...baseToProto(obj),
        ...radiusToProto(obj),
        ...colorToProto(obj),
        ...hollowToProto(obj),
        direction: pb.RotateDirection.CW,
    });
}
function rotateCwFromProto(obj: pb.Rotate): sc.CircleZone {
    return {
        type: sc.ObjectType.RotateCW,
        ...baseFromProto(obj),
        ...radiusFromProto(obj),
        ...colorFromProto(obj),
        ...hollowFromProto(obj),
    };
}

function stackToProto(obj: sc.StackZone): pb.Stack {
    return create(pb.StackSchema, {
        ...baseToProto(obj),
        ...radiusToProto(obj),
        ...colorToProto(obj),
        ...hollowToProto(obj),
        ...stackCountToProto(obj),
        ...multiHitToProto(obj),
    });
}
function stackFromProto(obj: pb.Stack): sc.StackZone {
    return {
        type: sc.ObjectType.Stack,
        ...baseFromProto(obj),
        ...radiusFromProto(obj),
        ...colorFromProto(obj),
        ...hollowFromProto(obj),
        ...stackCountFromProto(obj),
        ...multiHitFromProto(obj),
    };
}

function starburstToProto(obj: sc.StarburstZone): pb.Starburst {
    return create(pb.StarburstSchema, {
        ...baseToProto(obj),
        ...radiusToProto(obj),
        ...rotateableToProto(obj),
        ...colorToProto(obj),
        spokes: Math.round(obj.spokes),
        spokeWidth: Math.round(obj.spokeWidth),
    });
}
function starburstFromProto(obj: pb.Starburst): sc.StarburstZone {
    return {
        type: sc.ObjectType.Starburst,
        ...baseFromProto(obj),
        ...radiusFromProto(obj),
        ...rotateableFromProto(obj),
        ...colorFromProto(obj),
        spokes: obj.spokes,
        spokeWidth: obj.spokeWidth,
    };
}

const tetherMap = new EnumMap({
    [sc.TetherType.Line]: pb.TetherType.LINE,
    [sc.TetherType.Close]: pb.TetherType.CLOSE,
    [sc.TetherType.Far]: pb.TetherType.FAR,
    [sc.TetherType.MinusMinus]: pb.TetherType.MINUS_MINUS,
    [sc.TetherType.PlusMinus]: pb.TetherType.PLUS_MINUS,
    [sc.TetherType.PlusPlus]: pb.TetherType.PLUS_PLUS,
});

function tetherToProto(obj: sc.Tether): pb.Tether {
    return create(pb.TetherSchema, {
        ...baseToProto(obj),
        ...colorToProto(obj),
        tether: tetherMap.toProto(obj.tether),
        startId: obj.startId,
        endId: obj.endId,
        width: Math.round(obj.width),
    });
}
function tetherFromProto(obj: pb.Tether): sc.Tether {
    return {
        type: sc.ObjectType.Tether,
        ...baseFromProto(obj),
        ...colorFromProto(obj),
        tether: tetherMap.fromProto(obj.tether, sc.TetherType.Line),
        startId: obj.startId,
        endId: obj.endId,
        width: obj.width,
    };
}

const textStyleMap = new EnumMap({
    [sc.TextStyle.Outline]: pb.TextStyle.OUTLINE,
    [sc.TextStyle.Shadow]: pb.TextStyle.SHADOW,
    [sc.TextStyle.Plain]: pb.TextStyle.PLAIN,
});

function textToProto(obj: sc.TextObject): pb.Text {
    return create(pb.TextSchema, {
        ...baseToProto(obj),
        ...moveableToProto(obj),
        ...rotateableToProto(obj),
        ...colorToProto(obj),
        text: obj.text,
        stroke: obj.stroke,
        fontSize: Math.round(obj.fontSize),
        align: obj.align,
        style: textStyleMap.toProto(obj.style),
    });
}
function textFromProto(obj: pb.Text): sc.TextObject {
    return {
        type: sc.ObjectType.Text,
        ...baseFromProto(obj),
        ...moveableFromProto(obj),
        ...rotateableFromProto(obj),
        ...colorFromProto(obj),
        text: obj.text,
        stroke: obj.stroke,
        fontSize: obj.fontSize,
        align: obj.align,
        style: textStyleMap.fromProto(obj.style, sc.TextStyle.Outline),
    };
}

function towerToProto(obj: sc.TowerZone): pb.Tower {
    return create(pb.TowerSchema, {
        ...baseToProto(obj),
        ...radiusToProto(obj),
        ...colorToProto(obj),
        ...stackCountToProto(obj),
    });
}
function towerFromProto(obj: pb.Tower): sc.TowerZone {
    return {
        type: sc.ObjectType.Tower,
        ...baseFromProto(obj),
        ...radiusFromProto(obj),
        ...colorFromProto(obj),
        ...stackCountFromProto(obj),
    };
}

function triangleToProto(obj: sc.RectangleZone): pb.Triangle {
    return create(pb.TriangleSchema, {
        ...baseToProto(obj),
        ...resizeableToProto(obj),
        ...colorToProto(obj),
        ...hollowToProto(obj),
    });
}
function triangleFromProto(obj: pb.Triangle): sc.RectangleZone {
    return {
        type: sc.ObjectType.Triangle,
        ...baseFromProto(obj),
        ...resizeableFromProto(obj),
        ...colorFromProto(obj),
        ...hollowFromProto(obj),
    };
}
