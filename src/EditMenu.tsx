import { Button, Menu, MenuDivider, MenuItem, MenuList, MenuPopover, MenuTrigger } from '@fluentui/react-components';
import {
    ArrowRedoRegular,
    ArrowUndoRegular,
    ClipboardPasteRegular,
    CopyAddRegular,
    CopyRegular,
    CutRegular,
    DeleteRegular,
} from '@fluentui/react-icons';
import { useClipboardFunctions } from './clipboard';
import { EditMode } from './editMode';
import { useScene, useSceneUndoRedoPossible } from './SceneProvider';
import { selectAll, selectNone, useSelection } from './selection';
import { useDeleteSelection } from './shortcuts';
import { useCancelConnectionSelection, useEditMode } from './useEditMode';

// "Paste" shouldn't paste right under the cursor when used from the menu, or it always gets pasted in a small area.
// Instead it behaves like "paste in place" but with an offset.
const MENU_PASTE_OFFSET = { x: 10, y: 10 };

export const EditMenu: React.FC = () => {
    const { dispatch, step } = useScene();
    const [undoPossible, redoPossible] = useSceneUndoRedoPossible();
    const cancelConnectionSelection = useCancelConnectionSelection();
    const [selection, setSelection] = useSelection();
    const [editMode] = useEditMode();
    const { cut, copy, pasteInPlace, duplicateSelection } = useClipboardFunctions();
    const deleteSelection = useDeleteSelection();

    // Selections on not-the-current-step do not count
    const hasSelection = selection.size && step.objects.find((o) => selection.has(o.id));
    const canChangeSelection = editMode == EditMode.Normal && step.objects.length > 0;

    const undo = () => {
        cancelConnectionSelection();
        dispatch({ type: 'undo' });
    };
    const redo = () => {
        cancelConnectionSelection();
        dispatch({ type: 'redo' });
    };

    return (
        <Menu positioning="below-start" openOnHover>
            <MenuTrigger disableButtonEnhancement>
                <Button appearance="subtle">Edit</Button>
            </MenuTrigger>
            <MenuPopover>
                <MenuList>
                    <MenuItem
                        icon={<ArrowUndoRegular />}
                        onClick={undo}
                        persistOnClick
                        secondaryContent={'Ctrl+Z'}
                        disabled={!undoPossible}
                    >
                        Undo
                    </MenuItem>
                    <MenuItem
                        icon={<ArrowRedoRegular />}
                        onClick={redo}
                        persistOnClick
                        secondaryContent={'Ctrl+Y'}
                        disabled={!redoPossible}
                    >
                        Redo
                    </MenuItem>

                    <MenuDivider />

                    <MenuItem
                        icon={''}
                        onClick={() => setSelection(selectAll(step.objects))}
                        secondaryContent={'Ctrl+A'}
                        disabled={!canChangeSelection}
                    >
                        Select all
                    </MenuItem>
                    <MenuItem
                        icon={''}
                        onClick={() => setSelection(selectNone())}
                        secondaryContent={'Esc'}
                        disabled={!hasSelection || !canChangeSelection}
                    >
                        Select none
                    </MenuItem>

                    <MenuDivider />

                    <MenuItem icon={<CutRegular />} onClick={cut} secondaryContent={'Ctrl+X'} disabled={!hasSelection}>
                        Cut
                    </MenuItem>
                    <MenuItem
                        icon={<CopyRegular />}
                        onClick={copy}
                        secondaryContent={'Ctrl+C'}
                        disabled={!hasSelection}
                    >
                        Copy
                    </MenuItem>
                    <MenuItem
                        icon={<ClipboardPasteRegular />}
                        onClick={pasteInPlace ? () => pasteInPlace(MENU_PASTE_OFFSET) : undefined}
                        secondaryContent={'Ctrl+V'}
                    >
                        Paste
                    </MenuItem>
                    <MenuItem
                        icon={''}
                        onClick={pasteInPlace ? () => pasteInPlace() : undefined}
                        secondaryContent={'Ctrl+Shift+V'}
                    >
                        Paste in place
                    </MenuItem>

                    <MenuDivider />

                    <MenuItem
                        icon={<CopyAddRegular />}
                        onClick={duplicateSelection}
                        secondaryContent={'Ctrl+D'}
                        disabled={!hasSelection}
                    >
                        Duplicate selection
                    </MenuItem>
                    <MenuItem
                        icon={<DeleteRegular />}
                        onClick={deleteSelection}
                        secondaryContent={'Del'}
                        disabled={!hasSelection}
                    >
                        Delete selection
                    </MenuItem>
                </MenuList>
            </MenuPopover>
        </Menu>
    );
};
