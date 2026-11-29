import React, { type PropsWithChildren, useState } from 'react';
import { ClipboardFallbackContext, type ClipboardFallbackState } from './ClipboardFallbackContext';
import { DragSelectionContext, type SceneSelection, SelectionContext, SpotlightContext } from './SelectionContext';

export const SelectionProvider: React.FC<PropsWithChildren> = ({ children }) => {
    const state = useState<SceneSelection>(() => new Set());
    const dragState = useState<SceneSelection>(() => new Set());
    const spotlightState = useState<SceneSelection>(() => new Set());
    const clipboardFallbackState = useState<ClipboardFallbackState>(() => []);

    return (
        <SelectionContext value={state}>
            <SpotlightContext value={spotlightState}>
                <ClipboardFallbackContext value={clipboardFallbackState}>
                    <DragSelectionContext value={dragState}>{children}</DragSelectionContext>
                </ClipboardFallbackContext>
            </SpotlightContext>
        </SelectionContext>
    );
};
