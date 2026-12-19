import React from 'react';
import { ScenePreview } from '../render/SceneRenderer';
import {
    ArenaShape,
    GridType,
    TickType,
    type Arena,
    type Scene,
    type SceneObject,
    type SceneObjectPrototype,
} from '../scene';
import { getObjectPreviewPosition, getObjectPreviewSize } from './objectDragUtil';

export interface ObjectDragPreviewProps {
    object: SceneObjectPrototype;
}

export const ObjectDragPreview: React.FC<ObjectDragPreviewProps> = ({ object }) => {
    const size = getObjectPreviewSize(object);
    const position = getObjectPreviewPosition(object);

    const arena: Arena = {
        shape: ArenaShape.None,
        width: size.x,
        height: size.y,
        padding: 0,
        grid: { type: GridType.None },
        ticks: { type: TickType.None },
        backgroundImage: '',
        backgroundOpacity: 100,
    };

    const scene: Scene = {
        arena,
        nextId: 0,
        steps: [
            {
                objects: [{ id: 0, ...object, ...position, hide: false } as SceneObject],
            },
        ],
    };

    return (
        <ScenePreview scene={scene} arena={arena} width={size.x} height={size.y} backgroundColor="transparent" simple />
    );
};
