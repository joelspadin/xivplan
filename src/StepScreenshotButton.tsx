import {
    makeStyles,
    Menu,
    type MenuButtonProps,
    type MenuCheckedValueChangeData,
    type MenuCheckedValueChangeEvent,
    MenuGroup,
    MenuGroupHeader,
    MenuItemRadio,
    MenuItemSwitch,
    MenuList,
    MenuPopover,
    MenuTrigger,
    Portal,
    type SplitButtonProps,
    Toast,
    ToastTitle,
    useToastController,
} from '@fluentui/react-components';
import { ScreenshotRegular } from '@fluentui/react-icons';
import { useLocalStorageValue, useTimeoutEffect } from '@react-hookz/web';
import Konva from 'konva';
import React, { use, useCallback, useEffect, useRef, useState } from 'react';
import { CollapsableSplitButton } from './CollapsableToolbarButton';
import { getCanvasSize } from './coord';
import { MessageToast } from './MessageToast';
import { ObjectLoadingContext } from './ObjectLoadingContext';
import { ObjectLoadingProvider } from './ObjectLoadingProvider';
import { ScenePreview } from './render/SceneRenderer';
import { useScene } from './SceneProvider';
import { ToastDismissButton } from './ToastDismissButton';
import { useCancelConnectionSelection } from './useEditMode';
import { useHotkeys } from './useHotkeys';

const SCREENSHOT_TIMEOUT = 1000;

export type StepScreenshotButtonProps = SplitButtonProps;

export const StepScreenshotButton: React.FC<StepScreenshotButtonProps> = (props) => {
    const classes = useStyles();
    const { value: scale, set: setScale } = useLocalStorageValue('screenshotPixelRatio', { defaultValue: 2 });
    const { value: transparent, set: setTransparent } = useLocalStorageValue('screenshotTransparent', {
        defaultValue: false,
    });
    const [takingScreenshot, setTakingScreenshot] = useState(false);
    const { dispatchToast } = useToastController();
    const cancelConnectionSelection = useCancelConnectionSelection();

    const checkedValues: Record<string, string[]> = {
        scale: [scale?.toString() ?? '1'],
        transparent: transparent ? ['transparent'] : [],
    };

    const handleCheckedValueChanged = (e: MenuCheckedValueChangeEvent, data: MenuCheckedValueChangeData) => {
        switch (data.name) {
            case 'scale':
                setScale(parseInt(data.checkedItems?.[0] ?? '1'));
                break;

            case 'transparent':
                setTransparent((x) => !x);
                break;
        }
    };

    const handleScreenshotDone = (error?: unknown) => {
        setTakingScreenshot(false);

        if (error) {
            dispatchToast(<MessageToast title="Error" message={error} />, { intent: 'error' });
        } else {
            dispatchToast(<ScreenshotSuccessToast />, { intent: 'success', timeout: 2000 });
        }
    };

    // Cancel the screenshot if it takes too long so it can't get stuck.
    const handleTimeout = () => {
        if (!takingScreenshot) {
            return;
        }

        setTakingScreenshot(false);
        dispatchToast(<MessageToast title="Error" message="Screenshot timed out" />, { intent: 'error' });
    };

    useTimeoutEffect(handleTimeout, takingScreenshot ? SCREENSHOT_TIMEOUT : undefined);

    const startScreenshot = () => {
        cancelConnectionSelection();
        setTakingScreenshot(true);
    };

    useHotkeys(
        'mod+shift+c',
        { category: '7.Steps', help: 'Screenshot current step' },
        (ev) => {
            cancelConnectionSelection();
            setTakingScreenshot(true);
            ev.preventDefault();
        },
        [setTakingScreenshot],
    );

    return (
        <>
            <Menu
                positioning="below-end"
                checkedValues={checkedValues}
                onCheckedValueChange={handleCheckedValueChanged}
            >
                <MenuTrigger disableButtonEnhancement>
                    {(triggerProps: MenuButtonProps) => (
                        <CollapsableSplitButton
                            {...props}
                            menuButton={triggerProps}
                            primaryActionButton={{ onClick: startScreenshot, disabled: takingScreenshot }}
                            icon={<ScreenshotRegular />}
                            appearance="subtle"
                        />
                    )}
                </MenuTrigger>
                <MenuPopover>
                    <MenuList>
                        <MenuGroup>
                            <MenuGroupHeader>Screenshot scale</MenuGroupHeader>
                            <MenuItemRadio name="scale" value="1">
                                1X
                            </MenuItemRadio>
                            <MenuItemRadio name="scale" value="2">
                                2X
                            </MenuItemRadio>
                            <MenuItemRadio name="scale" value="4">
                                4X
                            </MenuItemRadio>
                        </MenuGroup>
                        <MenuGroup>
                            <MenuGroupHeader>Appearance</MenuGroupHeader>
                            <MenuItemSwitch name="transparent" value="transparent">
                                Transparent
                            </MenuItemSwitch>
                        </MenuGroup>
                    </MenuList>
                </MenuPopover>
            </Menu>
            {takingScreenshot && (
                <Portal mountNode={{ className: classes.screenshot }}>
                    <ObjectLoadingProvider>
                        <ScreenshotComponent
                            scale={scale}
                            transparent={transparent}
                            onScreenshotDone={handleScreenshotDone}
                        />
                    </ObjectLoadingProvider>
                </Portal>
            )}
        </>
    );
};

const ScreenshotSuccessToast = () => {
    return (
        <Toast>
            <ToastTitle action={<ToastDismissButton />}>Screenshot copied to clipboard</ToastTitle>
        </Toast>
    );
};

interface ScreenshotComponentProps {
    scale?: number;
    transparent?: boolean;
    onScreenshotDone: (error?: unknown) => void;
}

const ScreenshotComponent: React.FC<ScreenshotComponentProps> = ({ scale, transparent, onScreenshotDone }) => {
    const { isLoading } = use(ObjectLoadingContext);
    const { scene, arena, stepIndex } = useScene();
    const [frozenScene] = useState(scene);
    const [frozenStepIndex] = useState(stepIndex);
    const [frozenArena] = useState(arena);
    const ref = useRef<Konva.Stage>(null);

    // https://github.com/reactwg/react-compiler/discussions/18
    const takeScreenshot = useCallback(async () => {
        if (!ref.current) {
            onScreenshotDone(new Error('Stage missing'));
            return;
        }

        try {
            await copyToClipboard(ref.current, scale);
            onScreenshotDone();
        } catch (ex) {
            onScreenshotDone(ex);
        }
    }, [scale, onScreenshotDone]);

    // Delay screenshot by at least one render to make sure any objects that need
    // to load resources have reported that they are loading.
    const [firstRender, setFirstRender] = useState(true);
    useEffect(() => {
        const timeout = setTimeout(() => setFirstRender(false));
        return () => clearTimeout(timeout);
    }, [setFirstRender]);

    // Avoid double screenshot in development builds.
    const screenshotTakenRef = useRef(false);

    useEffect(() => {
        if (!firstRender && !isLoading && !screenshotTakenRef.current) {
            takeScreenshot();

            return () => {
                screenshotTakenRef.current = true;
            };
        }
    }, [firstRender, isLoading, takeScreenshot]);

    const size = getCanvasSize(frozenArena);

    return (
        <ScenePreview
            ref={ref}
            scene={frozenScene}
            arena={frozenArena}
            stepIndex={frozenStepIndex}
            width={size.width}
            height={size.height}
            backgroundColor={transparent ? 'transparent' : undefined}
        />
    );
};

async function copyToClipboard(stage: Konva.Stage, pixelRatio = 2) {
    const blob = (await stage.toBlob({ mimeType: 'image/png', pixelRatio })) as Blob;

    await navigator.clipboard.write([
        new ClipboardItem({
            [blob.type]: blob,
        }),
    ]);
}

const useStyles = makeStyles({
    screenshot: {
        visibility: 'hidden',
    },
});
