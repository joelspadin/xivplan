import {
    Menu,
    MenuButton,
    MenuDivider,
    MenuItem,
    MenuList,
    MenuPopover,
    MenuTrigger,
} from '@fluentui/react-components';
import { ArrowDownloadRegular, NewRegular, OpenRegular, SaveEditRegular, SaveRegular } from '@fluentui/react-icons';
import type React from 'react';
import { useState } from 'react';
import { saveFile } from '../file';
import { downloadScene, getBlobSource } from '../file/blob';
import { useConfirmNewFile } from '../file/confirm';
import { OpenDialog, SaveAsDialog } from '../file/FileDialog';
import { hotkeys } from '../hotkey';
import { useResetScene, useScene, useSetSource } from '../SceneProvider';
import { DialogOpenContext } from '../useCloseDialog';
import { useHotkeys } from '../useHotkeys';
import { useIsDirty, useSetSavedState } from '../useIsDirty';
import { useMenuStyles } from './useMenuStyles';

export const FileMenu: React.FC = () => {
    const classes = useMenuStyles();
    const isDirty = useIsDirty();
    const setSource = useSetSource();
    const setSavedState = useSetSavedState();
    const resetScene = useResetScene();
    const { canonicalScene, source } = useScene();
    const [confirmNewFile, renderModal] = useConfirmNewFile();

    const [saveAsOpen, setSaveAsOpen] = useState(false);
    const [openFileOpen, setOpenFileOpen] = useState(false);

    const newFile = async () => {
        if (await confirmNewFile()) {
            resetScene();
        }
    };

    const save = async () => {
        if (!source) {
            setSaveAsOpen(true);
        } else if (isDirty) {
            await saveFile(canonicalScene, source);
            setSavedState(canonicalScene);
        }
    };

    const download = () => {
        downloadScene(canonicalScene, source?.name);
        if (!source) {
            setSource(getBlobSource());
        }
    };

    useHotkeys(
        'mod+o',
        { category: '2.File', help: 'Open' },
        (e) => {
            setOpenFileOpen(true);
            e.preventDefault();
        },
        [setOpenFileOpen],
    );

    useHotkeys(
        'mod+s',
        { category: '2.File', help: 'Save' },
        (e) => {
            if (source) {
                save();
            } else {
                setSaveAsOpen(true);
            }
            e.preventDefault();
        },
        [save, setSaveAsOpen],
    );

    useHotkeys(
        'mod+shift+s',
        { category: '2.File', help: 'Save as' },
        (e) => {
            setSaveAsOpen(true);
            e.preventDefault();
        },
        [setSaveAsOpen],
    );

    return (
        <>
            {renderModal()}

            <Menu openOnHover hasIcons>
                <MenuTrigger disableButtonEnhancement>
                    <MenuButton appearance="subtle" className={classes.button}>
                        File
                    </MenuButton>
                </MenuTrigger>
                <MenuPopover>
                    <MenuList>
                        <MenuItem icon={<NewRegular />} onClick={newFile}>
                            New
                        </MenuItem>
                        <MenuItem
                            icon={<OpenRegular />}
                            secondaryContent={hotkeys('mod+o')}
                            onClick={() => setOpenFileOpen(true)}
                        >
                            Open...
                        </MenuItem>

                        <MenuDivider />

                        <MenuItem
                            icon={<SaveRegular />}
                            secondaryContent={hotkeys('mod+s')}
                            onClick={save}
                            disabled={!source || !isDirty}
                        >
                            Save
                        </MenuItem>
                        <MenuItem
                            icon={<SaveEditRegular />}
                            secondaryContent={hotkeys('mod+shift+s')}
                            onClick={() => setSaveAsOpen(true)}
                        >
                            Save as...
                        </MenuItem>
                        <MenuItem icon={<ArrowDownloadRegular />} onClick={download}>
                            Download
                        </MenuItem>
                    </MenuList>
                </MenuPopover>
            </Menu>

            <DialogOpenContext value={setOpenFileOpen}>
                <OpenDialog open={openFileOpen} onOpenChange={(ev, data) => setOpenFileOpen(data.open)} />
            </DialogOpenContext>
            <DialogOpenContext value={setSaveAsOpen}>
                <SaveAsDialog open={saveAsOpen} onOpenChange={(ev, data) => setSaveAsOpen(data.open)} />
            </DialogOpenContext>
        </>
    );
};
