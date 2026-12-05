import { Toolbar, ToolbarDivider, makeStyles } from '@fluentui/react-components';
import { SaveEditRegular, SaveRegular } from '@fluentui/react-icons';
import React, { use, useState, type ReactElement } from 'react';
import { InPortal } from 'react-reverse-portal';
import { CollapsableToolbarButton } from './CollapsableToolbarButton';
import { saveFile } from './file';
import { SaveAsDialog } from './file/FileDialog';
import { ShareDialogButton } from './file/ShareDialogButton';
import { EditMenu } from './menu/EditMenu';
import { FileMenu } from './menu/FileMenu';
import { ToolsMenu } from './menu/ToolsMenu';
import { useScene, type FileSource } from './SceneProvider';
import { StepScreenshotButton } from './StepScreenshotButton';
import { ToolbarContext } from './ToolbarContext';
import { DialogOpenContext } from './useCloseDialog';
import { useIsDirty, useSetSavedState } from './useIsDirty';

const useStyles = makeStyles({
    toolbar: {
        paddingLeft: 0,
        paddingRight: 0,
    },
});

export const MainToolbar: React.FC = () => {
    const classes = useStyles();
    const toolbarNode = use(ToolbarContext);

    return (
        <InPortal node={toolbarNode}>
            <Toolbar className={classes.toolbar}>
                <FileMenu />
                <EditMenu />
                <ToolsMenu />

                <ToolbarDivider />

                <SaveButton />

                <ShareDialogButton>Share</ShareDialogButton>

                <StepScreenshotButton>Screenshot</StepScreenshotButton>
            </Toolbar>
        </InPortal>
    );
};

interface SaveButtonState {
    type: 'save' | 'saveas';
    text: string;
    icon: ReactElement;
    disabled?: boolean;
}

function getSaveButtonState(source: FileSource | undefined, isDirty: boolean): SaveButtonState {
    if (!source || source.type === 'blob') {
        return { type: 'saveas', text: 'Save as', icon: <SaveEditRegular /> };
    }

    return { type: 'save', text: 'Save', icon: <SaveRegular />, disabled: !isDirty };
}

const SaveButton: React.FC = () => {
    const isDirty = useIsDirty();
    const setSavedState = useSetSavedState();
    const [saveAsOpen, setSaveAsOpen] = useState(false);
    const { canonicalScene, source } = useScene();

    const { type, text, icon, disabled } = getSaveButtonState(source, isDirty);

    const save = async () => {
        if (!source) {
            setSaveAsOpen(true);
        } else if (isDirty) {
            await saveFile(canonicalScene, source);
            setSavedState(canonicalScene);
        }
    };

    const handleClick = () => {
        switch (type) {
            case 'save':
                save();
                break;

            case 'saveas':
                setSaveAsOpen(true);
                break;
        }
    };

    return (
        <>
            <CollapsableToolbarButton icon={icon} appearance="subtle" disabled={disabled} onClick={handleClick}>
                {text}
            </CollapsableToolbarButton>

            <DialogOpenContext value={setSaveAsOpen}>
                <SaveAsDialog open={saveAsOpen} onOpenChange={(ev, data) => setSaveAsOpen(data.open)} />
            </DialogOpenContext>
        </>
    );
};
