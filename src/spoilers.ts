import { type DBSchema } from 'idb';
import { deleteObjectStoreIfExists, lazyOpenDB } from './database';

export async function getRevealedArenaPresets(): Promise<string[]> {
    const db = await getDatabase();

    const store = db.transaction('arenaPresets').objectStore('arenaPresets');
    return await store.getAllKeys();
}

export async function revealArenaPreset(key: string) {
    const db = await getDatabase();

    await db.put('arenaPresets', { key });
}

interface Schema extends DBSchema {
    arenaPresets: {
        key: string;
        value: { key: string };
    };
}

const CURRENT_VERSION = 1;

const db = lazyOpenDB<Schema>('xivplan-spoilers', CURRENT_VERSION, {
    upgrade(db, oldVersion, newVersion) {
        if (oldVersion > CURRENT_VERSION) {
            console.warn(
                `Spoilers database version downgrade from ${oldVersion} to ${newVersion}. Resetting database.`,
            );
            deleteObjectStoreIfExists(db, 'arenaPresets');
        }

        if (oldVersion < 1) {
            db.createObjectStore('arenaPresets', { keyPath: 'key' });
        }
    },
});

function getDatabase() {
    return db.get();
}
