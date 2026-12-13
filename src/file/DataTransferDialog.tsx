import {
    Button,
    Dialog,
    DialogActions,
    DialogContent,
    DialogSurface,
    DialogTitle,
    DialogTrigger,
    Link,
} from '@fluentui/react-components';
import { WarningFilled } from '@fluentui/react-icons';
import { useAsync, useLocalStorageValue, useMountEffect } from '@react-hookz/web';
import type React from 'react';
import { useState } from 'react';
import { HotkeyBlockingDialogBody } from '../HotkeyBlockingDialogBody';
import { DownloadLocalStorageButton } from './DownloadLocalStorageButton';
import { hasLocalStorageFiles } from './localStorage';

export const DataTransferDialog: React.FC = () => {
    const [shouldShow, { execute }] = useAsync(shouldShowDialog, false);
    useMountEffect(execute);

    return shouldShow.result ? <DataTransferDialogInner /> : undefined;
};

async function shouldShowDialog() {
    return window.location.origin !== 'https://xivplan.app' && (await hasLocalStorageFiles());
}

const DataTransferDialogInner: React.FC = () => {
    const didAutoShow = useLocalStorageValue<boolean>('didShowDataTransferDialog', { defaultValue: false });
    const [open, setOpen] = useState(!didAutoShow.value);

    if (!didAutoShow.value) {
        didAutoShow.set(true);
    }

    return (
        <Dialog open={open} onOpenChange={(ev, data) => setOpen(data.open)}>
            <DialogTrigger disableButtonEnhancement>
                <Button icon={<WarningFilled />} appearance="primary">
                    {' '}
                    Data transfer
                </Button>
            </DialogTrigger>
            <DialogSurface>
                <HotkeyBlockingDialogBody>
                    <DialogTitle>XIVPlan is moving</DialogTitle>
                    <DialogContent>
                        <p>
                            XIVPlan is changing domains from <strong>xivplan.netlify.app</strong> to{' '}
                            <strong>xivplan.app</strong>. You have plans saved to browser storage which will not
                            automatically transfer to the new domain.
                        </p>
                        <p>
                            Click "download plans" below to save a copy of your plans as a ZIP file. Extract it, then
                            open{' '}
                            <Link href="https://xivplan.app" target="_blank">
                                xivplan.app
                            </Link>{' '}
                            and drag and drop one of the plan files onto the page to open it in the new domain.
                        </p>
                    </DialogContent>
                    <DialogActions fluid>
                        <DownloadLocalStorageButton appearance="primary">Download plans</DownloadLocalStorageButton>

                        <DialogTrigger disableButtonEnhancement>
                            <Button>Close</Button>
                        </DialogTrigger>
                    </DialogActions>
                </HotkeyBlockingDialogBody>
            </DialogSurface>
        </Dialog>
    );
};
