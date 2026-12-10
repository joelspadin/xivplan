import { describe, expect, test } from 'vitest';
import { sceneToText, textToScene } from './file';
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

function testSceneToTextRoundTrip(scene: Readonly<Scene>) {
    const text = sceneToText(scene);
    const result = textToScene(text);

    expect(result).toEqual(scene);
}
