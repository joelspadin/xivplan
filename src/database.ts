import { openDB, type DBSchema, type IDBPDatabase, type OpenDBCallbacks, type StoreNames } from 'idb';

export class LazyDB<DBTypes extends DBSchema | unknown> {
    private openDB: (() => Promise<IDBPDatabase<DBTypes>>) | undefined;
    private promise: Promise<IDBPDatabase<DBTypes>> | undefined;

    constructor(openDB: () => Promise<IDBPDatabase<DBTypes>>) {
        this.openDB = openDB;
    }

    async get(): Promise<IDBPDatabase<DBTypes>> {
        if (this.promise === undefined) {
            if (this.openDB === undefined) {
                throw new Error('openDB function not set');
            }

            this.promise = this.openDB();
            this.openDB = undefined;
        }

        return this.promise;
    }
}

/**
 * Like idb.openDB(), but returns an object that defers the initialization of the
 * database until its get() function is called for the first time.
 *
 * This avoids errors when trying to import a file to use some of its functions
 * in tests, where IndexedDB is not supported, and that file defines a database.
 */
export function lazyOpenDB<DBTypes extends DBSchema | unknown = unknown>(
    name: string,
    version?: number,
    callbacks?: OpenDBCallbacks<DBTypes>,
): LazyDB<DBTypes> {
    return new LazyDB(() => openDB<DBTypes>(name, version, callbacks));
}

export function deleteObjectStoreIfExists<DBTypes extends DBSchema | unknown>(
    db: IDBPDatabase<DBTypes>,
    name: StoreNames<DBTypes>,
) {
    if (db.objectStoreNames.contains(name)) {
        db.deleteObjectStore(name);
    }
}
