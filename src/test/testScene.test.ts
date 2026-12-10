import { describe, expect, test } from 'vitest';
import {
    ArenaShape,
    EnemyIconStyle,
    EnemyRingStyle,
    GridType,
    isEnemy,
    isMarker,
    isPolygonZone,
    isProximityZone,
    isTether,
    isText,
    MarkerShape,
    ObjectType,
    PolygonOrientation,
    ProximityStyle,
    TetherType,
    TextStyle,
    TickType,
    type Arena,
    type Scene,
    type SceneObject,
    type UnknownObject,
} from '../scene';
import { TEST_SCENE } from './testScene';

describe('Test scene data', () => {
    test('uses all object types', () => {
        const notSceneObjects = new Set([ObjectType.Undefined, ObjectType.Cursor]);
        const expected = enumValues(ObjectType).difference(notSceneObjects);
        const actual = getObjectProps(TEST_SCENE, allObjects, (obj) => obj.type);

        expect(actual).toEqual(expected);
    });

    test('uses all marker shapes', () => {
        const expected = enumValues(MarkerShape);
        const actual = getObjectProps(TEST_SCENE, isMarker, (obj) => obj.shape);

        expect(actual).toEqual(expected);
    });

    test('uses all text styles', () => {
        const expected = enumValues(TextStyle);
        const actual = getObjectProps(TEST_SCENE, isText, (obj) => obj.style);

        expect(actual).toEqual(expected);
    });

    test('uses all enemy ring styles', () => {
        const expected = enumValues(EnemyRingStyle);
        const actual = getObjectProps(TEST_SCENE, isEnemy, (obj) => obj.ring);

        expect(actual).toEqual(expected);
    });

    test('uses all proximity styles', () => {
        const expected = enumValues(ProximityStyle);
        const actual = getObjectProps(TEST_SCENE, isProximityZone, (obj) => obj.proximityStyle);

        expect(actual).toEqual(expected);
    });

    test('uses all tether types', () => {
        const expected = enumValues(TetherType);
        const actual = getObjectProps(TEST_SCENE, isTether, (obj) => obj.tether);

        expect(actual).toEqual(expected);
    });

    test('uses all polygon orientations', () => {
        const expected = enumValues(PolygonOrientation);
        const actual = getObjectProps(TEST_SCENE, isPolygonZone, (obj) => obj.orient);

        expect(actual).toEqual(expected);
    });

    test('uses all text enemy icon styles', () => {
        const expected = enumValues(EnemyIconStyle);
        const actual = getObjectProps(TEST_SCENE, isEnemy, (obj) => obj.icon);

        expect(actual).toEqual(expected);
    });

    test('uses all arena shapes', () => {
        const expected = enumValues(ArenaShape);
        const actual = getArenaProps(TEST_SCENE, (arena) => arena.shape);

        expect(actual).toEqual(expected);
    });

    test('uses all arena grid types', () => {
        const expected = enumValues(GridType);
        const actual = getArenaProps(TEST_SCENE, (arena) => arena.grid.type);

        expect(actual).toEqual(expected);
    });

    test('uses all arena tick types', () => {
        const expected = enumValues(TickType);
        const actual = getArenaProps(TEST_SCENE, (arena) => arena.ticks?.type);

        expect(actual).toEqual(expected);
    });
});

function enumValues<T>(enumObject: { [s: string]: T }): Set<T> {
    return new Set(Object.values(enumObject));
}

function addIfDefined<T>(set: Set<NonNullable<T>>, item: T) {
    if (item !== undefined && item !== null) {
        set.add(item);
    }
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
function allObjects(obj: UnknownObject): obj is UnknownObject {
    return true;
}

function getObjectProps<T, U extends SceneObject>(
    scene: Readonly<Scene>,
    predicate: (obj: UnknownObject) => obj is U,
    func: (obj: Readonly<U>) => T,
): Set<NonNullable<T>> {
    const result = new Set<NonNullable<T>>();

    for (const step of scene.steps) {
        for (const obj of step.objects) {
            if (predicate(obj)) {
                addIfDefined(result, func(obj));
            }
        }
    }

    return result;
}

function getArenaProps<T>(scene: Readonly<Scene>, func: (arena: Readonly<Arena>) => T): Set<NonNullable<T>> {
    const result = new Set<NonNullable<T>>();

    addIfDefined(result, func(scene.arena));

    for (const step of scene.steps) {
        if (step.customArena) {
            addIfDefined(result, func(step.customArena));
        }
    }

    return result;
}
