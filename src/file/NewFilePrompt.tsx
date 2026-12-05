import {
    Button,
    Dialog,
    DialogActions,
    DialogContent,
    DialogSurface,
    DialogTitle,
    DialogTrigger,
} from '@fluentui/react-components';
import React, { useId } from 'react';
import { HotkeyBlockingDialogBody } from '../HotkeyBlockingDialogBody';
import { getAsyncModalResolveCallback } from '../useAsyncModal';
import { useIsDirty } from '../useIsDirty';
import { type FilePromptProps } from './FilePrompts';

export const NewFilePrompt: React.FC<FilePromptProps> = ({ resolve, ...props }) => {
    const isDirty = useIsDirty();
    const confirmId = useId();
    const onOpenChange = getAsyncModalResolveCallback(confirmId, resolve);

    return (
        <Dialog {...props} onOpenChange={onOpenChange}>
            <DialogSurface backdrop={{ appearance: 'dimmed' }}>
                <HotkeyBlockingDialogBody>
                    <DialogTitle>New plan</DialogTitle>
                    <DialogContent>
                        Are you sure you want to discard the current plan and start a new one?{' '}
                        {isDirty && 'Your unsaved changes will be lost.'}
                    </DialogContent>
                    <DialogActions>
                        <DialogTrigger>
                            <Button id={confirmId} appearance="primary">
                                Start a new plan
                            </Button>
                        </DialogTrigger>
                        <DialogTrigger>
                            <Button>Cancel</Button>
                        </DialogTrigger>
                    </DialogActions>
                </HotkeyBlockingDialogBody>
            </DialogSurface>
        </Dialog>
    );
};
