import { createContext, type Dispatch, type SetStateAction } from 'react';
import { type SceneObject } from './scene';

export type ClipboardFallbackState = readonly SceneObject[];
export const ClipboardFallbackContext = createContext<
    [ClipboardFallbackState, Dispatch<SetStateAction<ClipboardFallbackState>>]
>([[], () => {}]);
