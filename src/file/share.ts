import { use, useEffect } from 'react';
import { useLocation, useSearchParams } from 'react-router-dom';
import { jsonToScene, sceneToText, textToScene } from '../file';
import type { Scene } from '../scene';
import { interpretShareCode, SHARE_CODE_PREFIX } from './strategyBoardImport';

export function getShareLink(scene: Scene): string {
    const data = sceneToText(scene);
    return `${location.protocol}//${location.host}${location.pathname}p/${data}`;
}

const PLAN_PREFIX_V1 = '#/plan/';
const PLAN_PREFIX_V2 = '/p/';

function getPlanData(path: string, hash?: string, searchParams?: URLSearchParams): string | undefined {
    // Current share links are stored in the path as /p/<data>
    if (path.startsWith(PLAN_PREFIX_V2)) {
        return decodeURIComponent(path.substring(PLAN_PREFIX_V2.length));
    }

    // Older share links were stored in the hash as /#/plan/<data>
    if (hash?.startsWith(PLAN_PREFIX_V1)) {
        return decodeURIComponent(hash.substring(PLAN_PREFIX_V1.length));
    }

    // Even older share links were stored in search params as /?plan=<data>
    const data = searchParams?.get('plan');
    if (data) {
        return data;
    }

    return undefined;
}

export function parseSceneLink(url: URL): Scene | undefined;
export function parseSceneLink(path: string, hash: string, searchParams: URLSearchParams): Scene | undefined;
export function parseSceneLink(path: string | URL, hash?: string, searchParams?: URLSearchParams): Scene | undefined {
    if (path instanceof URL) {
        return parseSceneLink(path.pathname, path.hash, path.searchParams);
    }

    const data = getPlanData(path, hash, searchParams);
    if (data) {
        if (data.startsWith(SHARE_CODE_PREFIX)) {
            return interpretShareCode(data);
        }
        return textToScene(data);
    }

    return undefined;
}

export async function fetchScene(url: string) {
    const response = await fetch(url);
    const data = await response.text();

    if (data.startsWith(SHARE_CODE_PREFIX)) {
        return interpretShareCode(data);
    }

    return jsonToScene(data);
}

let urlCache = '';
let scenePromise: Promise<Scene | undefined> | undefined;
let sceneError: Error | string | unknown | undefined;

function getFetchScenePromise(url: string): Promise<Scene | undefined> {
    if (url === urlCache && scenePromise) {
        return scenePromise;
    }

    urlCache = url;
    scenePromise = fetchScene(url).catch((ex) => {
        console.error(`Failed to read plan from "${url}"`, ex);
        sceneError = ex;

        return undefined;
    });

    return scenePromise;
}

/**
 * Reads a plan's scene data from the URL. If this requires fetching data from an external site, it suspends until the
 * data is fetched.
 */
export function useSceneFromUrl(): Scene | undefined {
    const [searchParams] = useSearchParams();
    const { pathname, hash } = useLocation();

    let scene: Scene | undefined;
    let error: unknown | undefined;

    try {
        scene = parseSceneLink(pathname, hash, searchParams);
    } catch (ex) {
        console.error('Invalid plan data from URL', ex);
        error = ex;
    }

    useEffect(() => {
        sceneError = error;
    }, [error]);

    if (scene) {
        return scene;
    }

    const url = searchParams.get('url');
    if (url) {
        return use(getFetchScenePromise(url));
    }

    return undefined;
}

export function getSceneLoadError(): Error | string | unknown | undefined {
    return sceneError;
}
