import type { Vector2d } from 'konva/lib/types';
import { getAbsolutePosition, makeRelative, rotateCoord } from './coord';
import { getGroupCenter } from './copy';
import { EditMode } from './editMode';
import { isMoveable, isRotateable, type MoveableObject, type Scene } from './scene';
import { useScene } from './SceneProvider';
import { getSelectedObjects, selectNone, useSelection } from './selection';
import { useEditMode } from './useEditMode';

/** Returns a function that rotates the current selection by a given angle. Returns true if the rotation was attempted. */
export function useRotateSelection(): (angle: number) => boolean {
    const { step, scene, dispatch } = useScene();
    const [selection] = useSelection();
    const [editMode] = useEditMode();

    if (editMode !== EditMode.Normal) {
        return () => false;
    }
    if (!selection.size) {
        // It was attempted, but there was nothing to rotate.
        return () => true;
    }

    return (angle: number) => {
        const selectedObjects = getSelectedObjects(step, selection)
            .filter(isMoveable)
            // TODO: figure out the expected behavior of rotating a selection of >1 items that includes
            // objects attached to others (including those not in the selection).
            .filter((obj) => selection.size == 1 || obj.positionParentId == undefined);
        const center = getGroupCenter(scene, selectedObjects);

        dispatch({
            type: 'update',
            value: selectedObjects.map((obj) => rotateObject(scene, obj, center, angle)),
        });
        return true;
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

export function useDeleteSelection(): () => boolean {
    const [selection, setSelection] = useSelection();
    const [editMode] = useEditMode();
    const { dispatch } = useScene();

    if (!selection.size || editMode !== EditMode.Normal) {
        return () => false;
    }
    return () => {
        dispatch({ type: 'remove', ids: [...selection] });
        setSelection(selectNone());
        return true;
    };
}
