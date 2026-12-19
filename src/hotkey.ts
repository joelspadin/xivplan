const modifierKey = navigator.platform.startsWith('Mac') || navigator.platform === 'iPhone' ? '⌘' : 'Ctrl';

/**
 * Splits a key combination into its individual keys.
 */
export function splitKeys(keys: string) {
    return keys === '+' ? ['+'] : keys.split('+');
}

/**
 * Gets a display string for a key combination.
 */
export function hotkeys(keys: string) {
    return splitKeys(keys).map(formatKey).join('+');
}

/**
 * Gets a display string for a single keyboard key.
 */
export function formatKey(key: string) {
    // Some keys have a slightly different canonical label on keyboards
    // than the required format for hotkey registration.
    switch (key.toLowerCase()) {
        case 'mod':
            return modifierKey;
        case 'pagedown':
            return 'Page Dn';
        case 'pageup':
            return 'Page Up';
        case 'escape':
            return 'Esc';
        case 'delete':
            return 'Del';
    }
    return key.substring(0, 1).toUpperCase() + key.substring(1);
}
