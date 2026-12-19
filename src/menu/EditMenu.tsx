import {
    Menu,
    MenuButton,
    MenuDivider,
    MenuItem,
    MenuList,
    MenuPopover,
    MenuTrigger,
} from '@fluentui/react-components';
import {
    ArrowRedoRegular,
    ArrowUndoRegular,
    ClipboardPasteRegular,
    CopyAddRegular,
    CopyRegular,
    CutRegular,
    DeleteRegular,
} from '@fluentui/react-icons';
import { useClipboardFunctions } from '../clipboard';
import { EditMode } from '../editMode';
import { hotkeys } from '../hotkey';
import { useScene, useSceneUndoRedoPossible } from '../SceneProvider';
import { selectAll, selectNone, useSelection } from '../selection';
import { useDeleteSelection } from '../shortcuts';
import { useCancelConnectionSelection, useEditMode } from '../useEditMode';
import { useMenuStyles } from './useMenuStyles';

// "Paste" shouldn't paste right under the cursor when used from the menu, or it always gets pasted in a small area.
// Instead it behaves like "paste in place" but with an offset.
const MENU_PASTE_OFFSET = { x: 20, y: -20 };

export const EditMenu: React.FC = () => {
    const classes = useMenuStyles();
    const { dispatch, step } = useScene();
    const [undoPossible, redoPossible] = useSceneUndoRedoPossible();
    const cancelConnectionSelection = useCancelConnectionSelection();
    const [selection, setSelection] = useSelection();
    const [editMode] = useEditMode();
    const { cut, copy, pasteInPlace, duplicateSelection } = useClipboardFunctions();
    const deleteSelection = useDeleteSelection();

    const canSelectAll = editMode == EditMode.Normal && step.objects.length > 0;
    const canSelectNone = editMode == EditMode.Normal && selection.size > 0;

    const undo = () => {
        cancelConnectionSelection();
        dispatch({ type: 'undo' });
    };
    const redo = () => {
        cancelConnectionSelection();
        dispatch({ type: 'redo' });
    };

    return (
        <Menu openOnHover hasIcons>
            <MenuTrigger disableButtonEnhancement>
                <MenuButton appearance="subtle" className={classes.button}>
                    Edit
                </MenuButton>
            </MenuTrigger>
            <MenuPopover>
                <MenuList>
                    <MenuItem
                        icon={<ArrowUndoRegular />}
                        onClick={undo}
                        persistOnClick
                        secondaryContent={hotkeys('mod+z')}
                        disabled={!undoPossible}
                    >
                        Undo
                    </MenuItem>
                    <MenuItem
                        icon={<ArrowRedoRegular />}
                        onClick={redo}
                        persistOnClick
                        secondaryContent={hotkeys('mod+y')}
                        disabled={!redoPossible}
                    >
                        Redo
                    </MenuItem>

                    <MenuDivider />

                    <MenuItem
                        onClick={() => setSelection(selectAll(step.objects))}
                        secondaryContent={hotkeys('mod+a')}
                        disabled={!canSelectAll}
                    >
                        Select all
                    </MenuItem>
                    <MenuItem
                        onClick={() => setSelection(selectNone())}
                        secondaryContent="Esc"
                        disabled={!canSelectNone}
                    >
                        Select none
                    </MenuItem>

                    <MenuDivider />

                    <MenuItem
                        icon={<CutRegular />}
                        onClick={cut}
                        secondaryContent={hotkeys('mod+x')}
                        disabled={cut === undefined}
                    >
                        Cut
                    </MenuItem>
                    <MenuItem
                        icon={<CopyRegular />}
                        onClick={copy}
                        secondaryContent={hotkeys('mod+c')}
                        disabled={copy === undefined}
                    >
                        Copy
                    </MenuItem>
                    <MenuItem
                        icon={<ClipboardPasteRegular />}
                        onClick={() => pasteInPlace?.(MENU_PASTE_OFFSET)}
                        secondaryContent={hotkeys('mod+v')}
                        disabled={pasteInPlace === undefined}
                    >
                        Paste
                    </MenuItem>
                    <MenuItem
                        onClick={() => pasteInPlace?.()}
                        secondaryContent={hotkeys('mod+shift+v')}
                        disabled={pasteInPlace === undefined}
                    >
                        Paste in place
                    </MenuItem>

                    <MenuDivider />

                    <MenuItem
                        icon={<CopyAddRegular />}
                        onClick={duplicateSelection}
                        secondaryContent={hotkeys('mod+d')}
                        disabled={duplicateSelection === undefined}
                    >
                        Duplicate selection
                    </MenuItem>
                    <MenuItem
                        icon={<DeleteRegular />}
                        onClick={deleteSelection}
                        secondaryContent="Del"
                        disabled={deleteSelection === undefined}
                    >
                        Delete selection
                    </MenuItem>
                </MenuList>
            </MenuPopover>
        </Menu>
    );
};
