import type { Stage } from 'konva/lib/Stage';
import type { Vector2d } from 'konva/lib/types';
import { use, type Dispatch, type SetStateAction } from 'react';
import { ClipboardFallbackContext } from './ClipboardFallbackContext';
import { getSceneCoord } from './coord';
import { copyObjects } from './copy';
import { EditMode } from './editMode';
import { useStage } from './render/stage';
import type { Arena, Scene, SceneObject, SceneStep } from './scene';
import { useScene, type SceneAction } from './SceneProvider';
import { getSelectedObjects, isAnySelected, selectNewObjects, selectNone, useSelection } from './selection';
import type { SceneSelection } from './SelectionContext';
import { useEditMode } from './useEditMode';

const CLIPBOARD_MIME_TYPE = 'web application/vnd.xivplan+json';

function useClipboardFallback() {
    return use(ClipboardFallbackContext);
}

/**
 * Returns various clipboard-related functions. A function may be undefined if current
 * editor state does not allow that action (e.g. not in EditMode.Normal) (clipboard state
 * and content is not included in those calculations)
 */
export function useClipboardFunctions(): {
    cut: (() => Promise<void>) | undefined;
    copy: (() => Promise<void>) | undefined;
    paste: (() => Promise<void>) | undefined;
    pasteInPlace: ((offset?: Vector2d) => Promise<void>) | undefined;
    // Doesn't technically use the clipboard, but fits nicely here as the only other caller for pasteObjects()
    duplicateSelection: (() => void) | undefined;
} {
    const { step, dispatch } = useScene();
    const [editMode] = useEditMode();
    const [selection, setSelection] = useSelection();
    const [clipboardFallback, setClipboardFallback] = useClipboardFallback();
    const pasteObjects = usePasteObjects();

    const hasSelectionInStep = isAnySelected(step.objects, selection);
    const canAttemptCopy = hasSelectionInStep && editMode === EditMode.Normal;
    // TODO: create a hook that listens to navigator.clipboard events and tracks whether there are items to paste.
    const canAttemptPaste = pasteObjects && editMode === EditMode.Normal;

    return {
        cut: canAttemptCopy
            ? async () => {
                  dispatch({ type: 'remove', ids: [...selection] });
                  setSelection(selectNone());

                  await setClipboard(step, selection, setClipboardFallback);
              }
            : undefined,
        copy: canAttemptCopy
            ? async () => {
                  await setClipboard(step, selection, setClipboardFallback);
              }
            : undefined,
        paste: canAttemptPaste
            ? async () => {
                  const clipboard = await getClipboard(clipboardFallback);
                  pasteObjects(clipboard);
              }
            : undefined,
        pasteInPlace: canAttemptPaste
            ? async (offset) => {
                  const clipboard = await getClipboard(clipboardFallback);
                  pasteObjects(clipboard, false, offset);
              }
            : undefined,
        duplicateSelection:
            canAttemptPaste && hasSelectionInStep
                ? () => {
                      pasteObjects(getSelectedObjects(step, selection), false);
                  }
                : undefined,
    };
}

export async function setClipboard(
    step: SceneStep,
    selection: SceneSelection,
    setClipboardFallback: Dispatch<SetStateAction<readonly SceneObject[]>>,
) {
    const objects = getSelectedObjects(step, selection);

    if (!ClipboardItem.supports(CLIPBOARD_MIME_TYPE)) {
        setClipboardFallback(objects);
        return;
    }

    const item = new ClipboardItem({
        [CLIPBOARD_MIME_TYPE]: JSON.stringify(objects),
    });
    try {
        await navigator.clipboard.write([item]);
    } catch {
        // If native clipboard access is blocked, use the fallback
        setClipboardFallback(objects);
    }
}

export async function getClipboard(clipboardFallback: readonly SceneObject[]): Promise<readonly SceneObject[]> {
    if (!ClipboardItem.supports(CLIPBOARD_MIME_TYPE)) {
        return clipboardFallback;
    }

    let items;
    try {
        items = await navigator.clipboard.read();
    } catch {
        // If native clipboard access is blocked, use the fallback
        return clipboardFallback;
    }
    const item = items.find((item) => item.types.includes(CLIPBOARD_MIME_TYPE));

    if (!item) {
        return [];
    }

    const blob = await item.getType(CLIPBOARD_MIME_TYPE);
    const json = await blob.text();
    const objects = JSON.parse(json);

    if (!Array.isArray(objects)) {
        return [];
    }

    return objects as SceneObject[];
}

function usePasteObjects():
    ((objects: readonly SceneObject[], centerOnMouse?: boolean, offset?: Vector2d) => void) | undefined {
    const { dispatch, scene, arena, step } = useScene();
    const stage = useStage();
    const [, setSelection] = useSelection();

    if (!stage) {
        return undefined;
    }

    return (objects: readonly SceneObject[], centerOnMouse?: boolean, offset?: Vector2d) => {
        pasteObjects(stage, scene, arena, step, dispatch, setSelection, objects, centerOnMouse, offset);
    };
}

function pasteObjects(
    stage: Stage,
    scene: Scene,
    arena: Arena,
    step: SceneStep,
    dispatch: Dispatch<SceneAction>,
    setSelection: Dispatch<SetStateAction<SceneSelection>>,
    objects: readonly SceneObject[],
    centerOnMouse = true,
    // Offset for pasted objects from their original location. If set, centerOnMouse is ignored.
    offset?: Vector2d,
): void {
    if (objects.length === 0) {
        return;
    }

    const pointerPosition = stage.getRelativePointerPosition() ?? { x: 0, y: 0 };
    const newCenter = centerOnMouse ? getSceneCoord(scene, arena, pointerPosition) : undefined;

    const { objects: newObjects } = copyObjects(scene, step, objects, { offset, newCenter });

    if (newObjects.length) {
        dispatch({ type: 'add', object: newObjects });
        setSelection(selectNewObjects(scene, newObjects.length));
    }
}
