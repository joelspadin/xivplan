import { Button, Menu, MenuItem, MenuList, MenuPopover, MenuTrigger } from '@fluentui/react-components';
import { ArrowTurnLeftDownRegular, ArrowTurnRightDownRegular } from '@fluentui/react-icons';
import { useScene, type GroupMoveAction } from './SceneProvider';
import { useSelection } from './selection';
import { useRotateSelection } from './shortcuts';

const SUBMENU_HOVER_DELAY = 200;

export const ToolsMenu: React.FC = () => {
    return (
        <Menu positioning="below-end" openOnHover>
            <MenuTrigger disableButtonEnhancement>
                <Button appearance="subtle">Tools</Button>
            </MenuTrigger>
            <MenuPopover>
                <MenuList>
                    <RotationToolsMenu />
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
    const canRotate = rotateSelection && selection.size && step.objects.find((o) => selection.has(o.id));

    const rotateCallback = (angle: number) => (rotateSelection ? () => rotateSelection(angle) : undefined);

    return (
        <Menu hoverDelay={SUBMENU_HOVER_DELAY} hasIcons>
            <MenuTrigger disableButtonEnhancement>
                <MenuItem>Rotate</MenuItem>
            </MenuTrigger>
            <MenuPopover>
                <MenuList>
                    <MenuItem
                        icon={<ArrowTurnLeftDownRegular />}
                        onClick={rotateCallback(-90)}
                        secondaryContent="Ctrl+G"
                        disabled={!canRotate}
                    >
                        Rotate 90° counter-clockwise
                    </MenuItem>
                    <MenuItem
                        icon={<ArrowTurnRightDownRegular />}
                        onClick={rotateCallback(90)}
                        secondaryContent="Ctrl+H"
                        disabled={!canRotate}
                    >
                        Rotate 90° clockwise
                    </MenuItem>
                    <MenuItem onClick={rotateCallback(180)} secondaryContent="Ctrl+J" disabled={!canRotate}>
                        Rotate 180°
                    </MenuItem>
                </MenuList>
            </MenuPopover>
        </Menu>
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
        <Menu hoverDelay={SUBMENU_HOVER_DELAY} hasIcons>
            <MenuTrigger disableButtonEnhancement>
                <MenuItem>Reorder</MenuItem>
            </MenuTrigger>
            <MenuPopover>
                <MenuList>
                    <MenuItem
                        onClick={() => orderCallback('moveToTop')}
                        secondaryContent="Shift+Page Up"
                        disabled={!canChangeLayer || isTopLayer}
                    >
                        Move to top layer
                    </MenuItem>
                    <MenuItem
                        onClick={() => orderCallback('moveUp')}
                        persistOnClick
                        secondaryContent="Page Up"
                        disabled={!canChangeLayer || isTopLayer}
                    >
                        Move one layer up
                    </MenuItem>
                    <MenuItem
                        onClick={() => orderCallback('moveDown')}
                        persistOnClick
                        secondaryContent="Page Dn"
                        disabled={!canChangeLayer || isBottomLayer}
                    >
                        Move one layer down
                    </MenuItem>
                    <MenuItem
                        onClick={() => orderCallback('moveToBottom')}
                        secondaryContent="Shift+Page Dn"
                        disabled={!canChangeLayer || isBottomLayer}
                    >
                        Move to bottom layer
                    </MenuItem>
                </MenuList>
            </MenuPopover>
        </Menu>
    );
};
