import { describe, expect, test } from 'vitest';
import { sceneToText, sceneToTextV1, textToScene } from './file';
import { DEFAULT_SCENE, type Scene } from './scene';
import { TEST_SCENE } from './test/testScene';

describe('Scene to text converter', () => {
    test('default scene round trip', () => {
        testSceneToTextRoundTrip(DEFAULT_SCENE);
    });

    test('complex scene round trip', () => {
        testSceneToTextRoundTrip(TEST_SCENE);
    });
});

describe('Scene to text converter JSON', () => {
    test('default scene round trip', () => {
        testSceneToTextV1RoundTrip(DEFAULT_SCENE);
    });

    test('complex scene round trip', () => {
        testSceneToTextV1RoundTrip(TEST_SCENE);
    });
});

function testSceneToTextRoundTrip(scene: Readonly<Scene>) {
    const text = sceneToText(scene);
    const result = textToScene(text);

    console.log('PB size =', text.length);
    expect(result).toEqual(scene);
}

function testSceneToTextV1RoundTrip(scene: Readonly<Scene>) {
    const text = sceneToTextV1(scene);
    const result = textToScene(text);

    console.log('JSON size =', text.length);
    expect(result).toEqual(scene);
}
