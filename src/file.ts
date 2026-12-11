import { Base64 } from 'js-base64';
import { deflate, inflate } from 'pako';

import type { FileSource } from './SceneProvider';
import { downloadScene, openFileBlob } from './file/blob';
import { openFileFs, saveFileFs } from './file/filesystem';
import { openFileLocalStorage, saveFileLocalStorage } from './file/localStorage';
import { upgradeScene } from './file/upgrade';
import { sceneFromProto, sceneToProto } from './proto/scene';
import type { Scene } from './scene';

export async function saveFile(scene: Readonly<Scene>, source: FileSource): Promise<void> {
    switch (source.type) {
        case 'local':
            await saveFileLocalStorage(scene, source.name);
            break;

        case 'fs':
            await saveFileFs(scene, source.handle);
            break;

        case 'blob':
            downloadScene(scene, source.name);
            break;
    }
}

export async function openFile(source: FileSource): Promise<Scene> {
    const scene = await openFileUnvalidated(source);
    return upgradeScene(scene);
}

async function openFileUnvalidated(source: FileSource) {
    switch (source.type) {
        case 'local':
            return await openFileLocalStorage(source.name);

        case 'fs':
            return await openFileFs(source.handle);

        case 'blob':
            if (!source.file) {
                throw new Error('File not set');
            }
            return await openFileBlob(source.file);
    }
}

const PREFIX_V2 = 'a:';

export function sceneToText(scene: Readonly<Scene>): string {
    return sceneToTextV2(scene);
}

export function textToScene(data: string): Scene {
    switch (data.substring(0, 2)) {
        case PREFIX_V2:
            return textToSceneV2(data);

        default:
            return textToSceneV1(data);
    }
}

export function sceneToJson(scene: Readonly<Scene>): string {
    return JSON.stringify(scene, undefined, 2);
}

export function jsonToScene(json: string): Scene {
    const scene = JSON.parse(json);
    return upgradeAndValidateScene(scene);
}

function upgradeAndValidateScene(scene: Readonly<Scene>) {
    const upgraded = upgradeScene(scene);
    validateScene(upgraded);
    return upgraded;
}

function validateScene(obj: unknown): asserts obj is Scene {
    if (typeof obj !== 'object') {
        throw new Error('Expected an object');
    }

    // TODO: try to check that this is valid data
}

export function sceneToTextV1(scene: Readonly<Scene>): string {
    const compressed = deflate(sceneToJson(scene), { level: 9 });

    return Base64.fromUint8Array(compressed, true);
}

export function textToSceneV1(data: string): Scene {
    const decompressed = inflate(Base64.toUint8Array(data));

    return jsonToScene(new TextDecoder().decode(decompressed));
}

export function sceneToTextV2(scene: Readonly<Scene>): string {
    const buffer = sceneToProto(scene);
    const compressed = deflate(buffer, { level: 9 });

    return PREFIX_V2 + Base64.fromUint8Array(compressed, true);
}

export function textToSceneV2(data: string): Scene {
    if (!data.startsWith(PREFIX_V2)) {
        throw new Error('Not a v2 scene link');
    }

    const encoded = data.substring(PREFIX_V2.length);
    const decompressed = inflate(Base64.toUint8Array(encoded));

    const scene = sceneFromProto(decompressed);

    return upgradeAndValidateScene(scene);
}
