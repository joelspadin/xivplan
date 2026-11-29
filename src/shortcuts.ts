import type { Vector2d } from 'konva/lib/types';
import { getAbsolutePosition, makeRelative, rotateCoord } from './coord';
import { getGroupCenter } from './copy';
import { EditMode } from './editMode';
import { isMoveable, isRotateable, type MoveableObject, type Scene } from './scene';
import { useScene } from './SceneProvider';
import { getSelectedObjects, selectNone, useSelection } from './selection';
import { useEditMode } from './useEditMode';

/**
 * Returns a function that rotates the current selection by a given angle, or undefined if
 * rotation is not allowed in the current context. (a function will still be returned if rotation
 * is allowed but there is nothing to rotate)
 */
export function useRotateSelection(): ((angle: number) => void) | undefined {
    const { step, scene, dispatch } = useScene();
    const [selection] = useSelection();
    const [editMode] = useEditMode();

    if (editMode !== EditMode.Normal) {
        return undefined;
    }

    if (!selection.size || !step.objects.find((o) => selection.has(o.id) && isMoveable(o))) {
        // It can be attempted, but there is nothing to rotate.
        // Return a no-op function so that hotkey events are still captured
        return () => {};
    }

    return (angle: number) => {
        const selectedObjects = getSelectedObjects(step, selection)
            .filter(isMoveable)
            // TODO: figure out the expected behavior of rotating a selection of >1 items that includes
            // objects attached to others (including those not in the selection).
            .filter((obj) => selection.size == 1 || obj.positionParentId == undefined);
        if (!selectedObjects.length) {
            return;
        }
        const center = getGroupCenter(scene, selectedObjects);

        dispatch({
            type: 'update',
            value: selectedObjects.map((obj) => rotateObject(scene, obj, center, angle)),
        });
    };
}

function rotateObject<T extends MoveableObject>(
    scene: Readonly<Scene>,
    object: T,
    center: Vector2d,
    rotation: number,
): T {
    const pos = rotateCoord(getAbsolutePosition(scene, object), rotation, center);

    const update = { ...object, ...makeRelative(scene, pos, object.positionParentId) };

    if (isRotateable(object)) {
        return {
            ...update,
            rotation: (object.rotation + rotation) % 360,
        };
    }

    return update;
}

export function useDeleteSelection(): (() => void) | undefined {
    const [selection, setSelection] = useSelection();
    const [editMode] = useEditMode();
    const { dispatch } = useScene();

    if (!selection.size || editMode !== EditMode.Normal) {
        return undefined;
    }
    return () => {
        dispatch({ type: 'remove', ids: [...selection] });
        setSelection(selectNone());
    };
}
