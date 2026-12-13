import { create, fromBinary, toBinary } from '@bufbuild/protobuf';
import * as sc from '../scene';
import { arenaFromProto, arenaToProto } from './arena';
import { objectFromProto, objectToProto } from './object';
import * as pb from './scene_pb';
import { required } from './util';

/**
 * Serializes a scene to protobuf.
 */
export function sceneToProto(scene: Readonly<sc.Scene>): Uint8Array {
    const message = create(pb.SceneSchema);

    message.nextId = scene.nextId;
    message.arena = arenaToProto(scene.arena);
    message.steps = scene.steps.map(stepToProto);

    return toBinary(pb.SceneSchema, message);
}

/**
 * Deserializes a scene from protobuf.
 */
export function sceneFromProto(buffer: Uint8Array): sc.Scene {
    const message = fromBinary(pb.SceneSchema, buffer);

    return {
        nextId: message.nextId,
        arena: arenaFromProto(message.arena),
        steps: message.steps.map(stepFromProto),
    };
}

function stepToProto(obj: sc.SceneStep): pb.SceneStep {
    return create(pb.SceneStepSchema, {
        objects: obj.objects.map(objectToProto),
        ...(obj.customArena && { customArena: arenaToProto(obj.customArena) }),
    });
}

function stepFromProto(message: pb.SceneStep): sc.SceneStep {
    required(message, 'Step is missing');

    return {
        objects: message.objects.map(objectFromProto),
        customArena: message.customArena ? arenaFromProto(message.customArena) : undefined,
    };
}
