import { create } from '@bufbuild/protobuf';
import * as sc from '../scene';
import type { ExtractType } from '../util';
import * as pb from './scene_pb';
import { EnumMap, required, SceneFileError, type ExtractCase, type PbUnionCase, type PbUnionValue } from './util';

export function arenaToProto(obj: sc.Arena): pb.Arena {
    return create(pb.ArenaSchema, {
        shape: arenaShapeToProto(obj.shape),
        width: Math.round(obj.width),
        height: Math.round(obj.height),
        padding: Math.round(obj.padding),
        grid: arenaGridToProto(obj.grid),
        ticks: obj.ticks ? arenaTicksToProto(obj.ticks) : undefined,
        backgroundImage: obj.backgroundImage,
        backgroundOpacity: obj.backgroundOpacity,
    });
}

export function arenaFromProto(obj: pb.Arena | undefined): sc.Arena {
    required(obj, 'Arena is missing');

    return {
        shape: arenaShapeFromProto(obj.shape),
        width: obj.width,
        height: obj.height,
        padding: obj.padding,
        grid: arenaGridFromProto(obj.grid),
        ticks: arenaTicksFromProto(obj.ticks),
        backgroundImage: obj.backgroundImage,
        backgroundOpacity: obj.backgroundOpacity,
    };
}

function arenaGridToProto(obj: sc.Grid): pb.Grid | undefined {
    const converter = (gridToProtoMap as GridToProtoMapGeneric)[obj.type];

    if (converter === undefined) {
        throw new SceneFileError(`Unimplemented grid type: ${obj.type}`);
    }

    return converter(obj);
}
function arenaGridFromProto(obj: pb.Grid | undefined): sc.Grid {
    if (obj?.type.case === undefined) {
        return { type: sc.GridType.None };
    }

    const converter = (gridFromProtoMap as GridFromProtoMapGeneric)[obj.type.case];
    return converter(obj.type);
}

const shapes = new EnumMap({
    [sc.ArenaShape.None]: pb.ArenaShape.NONE,
    [sc.ArenaShape.Rectangle]: pb.ArenaShape.RECTANGLE,
    [sc.ArenaShape.Circle]: pb.ArenaShape.CIRCLE,
});

function arenaShapeToProto(obj: sc.ArenaShape): pb.ArenaShape {
    return shapes.toProto(obj);
}
function arenaShapeFromProto(obj: pb.ArenaShape): sc.ArenaShape {
    return shapes.fromProto(obj, sc.ArenaShape.None);
}

function arenaTicksToProto(obj: sc.Ticks): pb.Ticks | undefined {
    const converter = (ticksToProtoMap as TicksToProtoMapGeneric)[obj.type];

    if (converter === undefined) {
        throw new SceneFileError(`Unimplemented ticks type: ${obj.type}`);
    }

    return converter(obj);
}
function arenaTicksFromProto(obj: pb.Ticks | undefined): sc.Ticks {
    if (obj?.type.case === undefined) {
        return { type: sc.TickType.None };
    }

    const converter = (ticksFromProtoMap as TicksFromProtoMapGeneric)[obj.type.case];
    return converter(obj.type);
}

type GridUnion = pb.Grid['type'];
type GridUnionCase = PbUnionCase<GridUnion>;
type GridUnionValue<T extends GridUnionCase> = PbUnionValue<GridUnion, T>;

type GridToProtoConverter<T extends sc.GridType, U = ExtractType<sc.Grid, T>> = (obj: U) => pb.Grid | undefined;
type GridToProtoMap = {
    [T in sc.GridType]: GridToProtoConverter<T>;
};
type GridToProtoMapGeneric = Record<sc.GridType, (grid: sc.Grid) => pb.Grid | undefined>;

type GridFromProtoConverter<T extends GridUnionCase, U = ExtractCase<GridUnion, T>> = (obj: U) => sc.Grid;
type GridFromProtoMap = {
    [T in GridUnionCase]: GridFromProtoConverter<T>;
};
type GridFromProtoMapGeneric = Record<GridUnionCase, (obj: GridUnion) => sc.Grid>;

const gridToProtoMap: GridToProtoMap = {
    [sc.GridType.None]: () => undefined,
    [sc.GridType.Rectangular]: (grid) => createGrid(grid, 'rectangular', gridRectToProto),
    [sc.GridType.Radial]: (grid) => createGrid(grid, 'radial', gridRadialToProto),
    [sc.GridType.CustomRectangular]: (grid) => createGrid(grid, 'customRectangular', gridCustomRectToProto),
    [sc.GridType.CustomRadial]: (grid) => createGrid(grid, 'customRadial', gridCustomRadialToProto),
};

const gridFromProtoMap: GridFromProtoMap = {
    rectangular: (obj) => gridRectFromProto(obj.value),
    radial: (obj) => gridRadialFromProto(obj.value),
    customRectangular: (obj) => gridCustomRectFromProto(obj.value),
    customRadial: (obj) => gridCustomRadialFromProto(obj.value),
};

function createGrid<T extends sc.Grid, C extends GridUnionCase>(
    grid: T,
    type: C,
    convert: (grid: T) => GridUnionValue<C>,
): pb.Grid {
    return create(pb.GridSchema, {
        type: {
            case: type,
            value: convert(grid),
        } as GridUnion,
    });
}

function gridRectToProto(grid: sc.RectangularGrid): pb.RectangularGrid {
    return create(pb.RectangularGridSchema, {
        rows: grid.rows,
        columns: grid.columns,
    });
}
function gridRectFromProto(obj: pb.RectangularGrid): sc.RectangularGrid {
    return {
        type: sc.GridType.Rectangular,
        rows: Math.round(obj.rows),
        columns: Math.round(obj.columns),
    };
}

function gridRadialToProto(grid: sc.RadialGrid): pb.RadialGrid {
    return create(pb.RadialGridSchema, {
        angularDivs: Math.round(grid.angularDivs),
        radialDivs: Math.round(grid.radialDivs),
        startAngle: grid.startAngle,
    });
}
function gridRadialFromProto(obj: pb.RadialGrid): sc.RadialGrid {
    return {
        type: sc.GridType.Radial,
        angularDivs: obj.angularDivs,
        radialDivs: obj.radialDivs,
        startAngle: obj.startAngle,
    };
}

function gridCustomRectToProto(grid: sc.CustomRectangularGrid): pb.CustomRectangularGrid {
    return create(pb.CustomRectangularGridSchema, {
        rows: grid.rows,
        columns: grid.columns,
    });
}
function gridCustomRectFromProto(obj: pb.CustomRectangularGrid): sc.CustomRectangularGrid {
    return {
        type: sc.GridType.CustomRectangular,
        rows: obj.rows,
        columns: obj.columns,
    };
}

function gridCustomRadialToProto(grid: sc.CustomRadialGrid): pb.CustomRadialGrid {
    return create(pb.CustomRadialGridSchema, {
        rings: grid.rings,
        spokes: grid.spokes,
    });
}
function gridCustomRadialFromProto(obj: pb.CustomRadialGrid): sc.CustomRadialGrid {
    return {
        type: sc.GridType.CustomRadial,
        rings: obj.rings,
        spokes: obj.spokes,
    };
}

type TicksUnion = pb.Ticks['type'];
type TicksUnionCase = Exclude<TicksUnion['case'], undefined>;
type TicksUnionValue<T> = (TicksUnion & { case: T })['value'];

type TicksToProtoConverter<T extends sc.TickType> = (obj: sc.Ticks & { type: T }) => pb.Ticks | undefined;
type TicksToProtoMap = {
    [T in sc.TickType]: TicksToProtoConverter<T>;
};
type TicksToProtoMapGeneric = Record<sc.TickType, (ticks: sc.Ticks) => pb.Ticks | undefined>;

type TicksFromProtoConverter<T extends TicksUnionCase> = (obj: TicksUnion & { case: T }) => sc.Ticks;
type TicksFromProtoMap = {
    [T in TicksUnionCase]: TicksFromProtoConverter<T>;
};
type TicksFromProtoMapGeneric = Record<TicksUnionCase, (obj: TicksUnion) => sc.Ticks>;

const ticksToProtoMap: TicksToProtoMap = {
    [sc.TickType.None]: () => undefined,
    [sc.TickType.Rectangular]: (ticks) => createTicks(ticks, 'rectangular', ticksRectToProto),
    [sc.TickType.Radial]: (ticks) => createTicks(ticks, 'radial', ticksRadialToProto),
};

const ticksFromProtoMap: TicksFromProtoMap = {
    rectangular: (obj) => ticksRectFromProto(obj.value),
    radial: (obj) => ticksRadialFromProto(obj.value),
};

function createTicks<T extends sc.Ticks, C extends TicksUnionCase>(
    ticks: T,
    type: C,
    convert: (ticks: T) => TicksUnionValue<C>,
): pb.Ticks {
    return create(pb.TicksSchema, {
        type: {
            case: type,
            value: convert(ticks),
        } as TicksUnion,
    });
}

function ticksRectToProto(ticks: sc.RectangularTicks): pb.RectangularTicks {
    return create(pb.RectangularTicksSchema, {
        rows: ticks.rows,
        columns: ticks.columns,
    });
}
function ticksRectFromProto(obj: pb.RectangularTicks): sc.RectangularTicks {
    return {
        type: sc.TickType.Rectangular,
        rows: obj.rows,
        columns: obj.columns,
    };
}

function ticksRadialToProto(ticks: sc.RadialTicks): pb.RadialTicks {
    return create(pb.RadialTicksSchema, {
        majorStart: ticks.majorStart,
        majorCount: Math.round(ticks.majorCount),
        minorStart: ticks.minorStart,
        minorCount: Math.round(ticks.minorCount),
    });
}
function ticksRadialFromProto(obj: pb.RadialTicks): sc.RadialTicks {
    return {
        type: sc.TickType.Radial,
        majorStart: obj.majorStart,
        majorCount: obj.majorCount,
        minorStart: obj.minorStart,
        minorCount: obj.minorCount,
    };
}
