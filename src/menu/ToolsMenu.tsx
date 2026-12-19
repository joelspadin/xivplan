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
    ArrowBetweenDownRegular,
    ArrowBetweenUpRegular,
    ArrowDownloadRegular,
    ArrowTurnLeftDownRegular,
    ArrowTurnRightDownRegular,
    ArrowUploadRegular,
} from '@fluentui/react-icons';
import { hotkeys } from '../hotkey';
import { useScene, type GroupMoveAction } from '../SceneProvider';
import { isAnySelected, useSelection } from '../selection';
import { useRotateSelection } from '../shortcuts';
import { useMenuStyles } from './useMenuStyles';

export const ToolsMenu: React.FC = () => {
    const classes = useMenuStyles();

    return (
        <Menu openOnHover hasIcons>
            <MenuTrigger disableButtonEnhancement>
                <MenuButton appearance="subtle" className={classes.button}>
                    Tools
                </MenuButton>
            </MenuTrigger>
            <MenuPopover>
                <MenuList>
                    <RotationToolsMenu />

                    <MenuDivider />

                    <ReorderToolsMenu />
                </MenuList>
            </MenuPopover>
        </Menu>
    );
};

const RotationToolsMenu: React.FC = () => {
    const rotateSelection = useRotateSelection();
    const [selection] = useSelection();
    const { step } = useScene();

    // rotateSelection will still be defined if the only selection is in another step, even if it is always a no-op,
    // to allow capturing the hotkeys. We should still disable the menu when we know it's a no-op.
    const canRotate = rotateSelection && isAnySelected(step.objects, selection);

    const rotateCallback = (angle: number) => () => rotateSelection?.(angle);

    return (
        <>
            <MenuItem
                icon={<ArrowTurnLeftDownRegular />}
                onClick={rotateCallback(-90)}
                secondaryContent={hotkeys('mod+g')}
                disabled={!canRotate}
            >
                Rotate 90° counter-clockwise
            </MenuItem>
            <MenuItem
                icon={<ArrowTurnRightDownRegular />}
                onClick={rotateCallback(90)}
                secondaryContent={hotkeys('mod+h')}
                disabled={!canRotate}
            >
                Rotate 90° clockwise
            </MenuItem>
            <MenuItem onClick={rotateCallback(180)} secondaryContent={hotkeys('mod+j')} disabled={!canRotate}>
                Rotate 180°
            </MenuItem>
        </>
    );
};

const ReorderToolsMenu: React.FC = () => {
    const [selection] = useSelection();
    const { dispatch, step } = useScene();

    const stepObjectIds = step.objects.map((o) => o.id);
    const selectionInStep = new Set(stepObjectIds.filter((id) => selection.has(id)));

    const canChangeLayer = selectionInStep.size > 0 && selectionInStep.size < step.objects.length;
    const isTopLayer =
        canChangeLayer &&
        stepObjectIds.findIndex((id) => selectionInStep.has(id)) == stepObjectIds.length - selectionInStep.size;
    const isBottomLayer =
        canChangeLayer && stepObjectIds.findLastIndex((id) => selectionInStep.has(id)) == selectionInStep.size - 1;

    const orderCallback = (type: GroupMoveAction['type']) => {
        dispatch({ type, ids: [...selection] });
    };

    return (
        <>
            <MenuItem
                icon={<ArrowUploadRegular />}
                onClick={() => orderCallback('moveToTop')}
                secondaryContent="Shift+Page Up"
                disabled={!canChangeLayer || isTopLayer}
            >
                Move to top layer
            </MenuItem>
            <MenuItem
                icon={<ArrowBetweenUpRegular />}
                onClick={() => orderCallback('moveUp')}
                persistOnClick
                secondaryContent="Page Up"
                disabled={!canChangeLayer || isTopLayer}
            >
                Move one layer up
            </MenuItem>
            <MenuItem
                icon={<ArrowBetweenDownRegular />}
                onClick={() => orderCallback('moveDown')}
                persistOnClick
                secondaryContent="Page Dn"
                disabled={!canChangeLayer || isBottomLayer}
            >
                Move one layer down
            </MenuItem>
            <MenuItem
                icon={<ArrowDownloadRegular />}
                onClick={() => orderCallback('moveToBottom')}
                secondaryContent="Shift+Page Dn"
                disabled={!canChangeLayer || isBottomLayer}
            >
                Move to bottom layer
            </MenuItem>
        </>
    );
};
