import { createContext } from 'react';
import { FakeObjectType, type SceneObject, type UndefinedObject } from '../scene';

export const ObjectContext = createContext<SceneObject | UndefinedObject>({
    type: FakeObjectType.Undefined,
    opacity: 0,
    id: -1,
    hide: false,
});
