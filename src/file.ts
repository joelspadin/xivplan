import { Base64 } from 'js-base64';
import { deflate, inflate } from 'pako';

import type { FileSource } from './SceneProvider';
import { downloadScene, openFileBlob } from './file/blob';
import { openFileFs, saveFileFs } from './file/filesystem';
import { openFileLocalStorage, saveFileLocalStorage } from './file/localStorage';
import { upgradeScene } from './file/upgrade';
import { sceneFromProto, sceneToProto } from './proto/proto';
import type { Scene } from './scene';

/**
 * Saves a scene to its file source.
 *
 * (For BlobFileSource, this triggers the browser to download the scene as a new file.)
 */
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

/**
 * Opens a scene from a file source.
 *
 * Note that the scene is not automatically associated with the FileSource. You
 * need to keep track of it separately (e.g. with useLoadScene()) and pass the
 * same source to saveFile() in order to save back to the same file.
 */
export async function openFile(source: FileSource): Promise<Scene> {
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

/**
 * Encodes a scene to a text string.
 */
export function sceneToText(scene: Readonly<Scene>): string {
    return sceneToTextV2(scene);
}

const PREFIX_V2 = 'a:';

/**
 * Decodes a scene from a text string.
 */
export function textToScene(data: string): Scene {
    // There are multiple data formats. The initial format had no prefix, while
    // later versions add a prefix that uses a character that cannot appear in
    // version 1 data.
    switch (data.substring(0, 2)) {
        case PREFIX_V2:
            return textToSceneV2(data);

        default:
            return textToSceneV1(data);
    }
}

/**
 * Encodes a scene to a JSON string.
 *
 * This is the format used by .xivplan files.
 */
export function sceneToJson(scene: Readonly<Scene>): string {
    return JSON.stringify(scene, undefined, 2);
}

/**
 * Decodes a scene from a JSON string.
 *
 * This is the format used by .xivplan files.
 */
export function jsonToScene(json: string): Scene {
    const scene = JSON.parse(json);
    return upgradeScene(scene);
}

/**
 * Encodes a scene to a string using the V1 (JSON) format.
 *
 * Do not use this function outside of unit tests. Use sceneToText() to get the
 * latest version format.
 */
export function sceneToTextV1(scene: Readonly<Scene>): string {
    const compressed = deflate(sceneToJson(scene), { level: 9 });

    return Base64.fromUint8Array(compressed, true);
}

/**
 * Decodes a scene from a string using the V1 (JSON) format.
 *
 * Do not use this function outside of unit tests. Use textToScene() to read any
 * version format.
 */
export function textToSceneV1(data: string): Scene {
    const decompressed = inflate(Base64.toUint8Array(data));

    return jsonToScene(new TextDecoder().decode(decompressed));
}

/**
 * Encodes a scene to a string using the V2 (protobuf) format.
 *
 * Do not use this function outside of unit tests. Use sceneToText() to get the
 * latest version format.
 */
export function sceneToTextV2(scene: Readonly<Scene>): string {
    const buffer = sceneToProto(scene);
    const compressed = deflate(buffer, { level: 9 });

    return PREFIX_V2 + Base64.fromUint8Array(compressed, true);
}

/**
 * Decodes a scene from a string using the V2 (protobuf) format.
 *
 * Do not use this function outside of unit tests. Use textToScene() to read any
 * version format.
 */
export function textToSceneV2(data: string): Scene {
    if (!data.startsWith(PREFIX_V2)) {
        throw new Error('Not a v2 scene link');
    }

    const encoded = data.substring(PREFIX_V2.length);
    const decompressed = inflate(Base64.toUint8Array(encoded));

    return sceneFromProto(decompressed);
}
