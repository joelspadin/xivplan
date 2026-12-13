import { ArenaShape, GridType, TickType, type Arena, type ArenaPreset } from '../scene';

export const SPOKES_45_DEGREES = [0, 45, 90, 135, 180, 225, 270, 315];

export function getPresetArena(preset: ArenaPreset): Arena {
    return {
        shape: ArenaShape.None,
        width: 600,
        height: 600,
        padding: 120,
        grid: { type: GridType.None },
        ticks: { type: TickType.None },
        backgroundImage: '',
        backgroundOpacity: 100,
        ...preset.arena,
    };
}
