# Changelog

This page tracks notable changes made to XIVPlan. Not every change will be listed here.

## Dec 13, 2026

- Share links are now encoded with protobuf instead of JSON, making them much shorter than before.
  - They still aren't short, but they are typically about half as long as before.
- The site has a new domain at https://xivplan.app. Site-specific data won't carry over to the new domain, so it will also remain available at https://xivplan.netlify.app, and I will not set up an automatic redirect to the new domain. To try to let users know this is happening, a "data transfer" notification now appears when accessing the site from the old domain while plans are saved to browser storage.

## Dec 5, 2026

- Reorganized the toolbar to have "File", "Edit", and "Tools" menus instead of open, save, undo, and redo buttons.
  - Added buttons for many actions which previously only had keyboard shortcuts.
  - Added a button to reset everything and start a new plan.
  - There is still a save button on the toolbar so you can quickly save and check if there are unsaved changes, but it no longer has a dropdown menu.

## Nov 13, 2026

- Added support for importing strategy board share codes. Things won't look exactly as they do in game, but they will be as close an approximation as possible with the objects XIVPlan supports.

## Sep 26, 2026

- When dragging an object from the left panel onto the scene, the drag preview will now match the object to be created instead of the icon from the panel.

## Sep 20, 2026

- Added support for indicating that a stack AOE hits multiple times.
- Fixed an issue where arrow patterns in stack and knockback zones did not always appear in screenshots.

## Sep 13, 2026

- Added support for adjusting the size of the indicator in the center of a proximity AOE.
- Updated various toggle button controls for improved consistency.

## Aug 29, 2026

- Added class icons for party objects.

## Aug 17, 2026

- Added a ground-targeted version of proximity AOEs.
  - Also added support for rotating the center icon in preparation for importing strategy board links.
- Look away/towards objects can now be rotated as well.

## Aug 9, 2026

- Added an option to display an icon in the center of enemy objects. There are three icon styles (taken from the strategy board image set).
- Added an option to hide the enemy hitbox ring.
- Updated some enemy ring styles to have flank arrows.
- Fixed an issue where segmented controls (e.g. waymark shape, enemy ring style, etc.) would show the last-active value when selecting multiple objects with different values.

## July 23, 2026

- Added modifier keys when adjusting line/cone control points:
  - `Shift` prevents changes to the rotation of the object.
  - `Ctrl` prevents changes to the length/radius of the object.
  - `Alt` disables snapping to nearby 15 degree increments.
- Reworked resizing of rectangular objects and changed the modifier keys:
  - `Shift` to enable proportional resize now works on edge handles as well as corners.
  - `Shift` now disables proportional resize on objects that are proportional by default.
  - The key to resize symmetrically about the object's center changed from `Alt` to `Ctrl`.
  - Fixed an issue where dragging a resize handle to the opposite side of the object caused its position to migrate such that it was different after returning the handle to its original position.
- Added an option to make the screenshot padding area transparent.

## June 20, 2026

- Added a way to override the arena settings for individual steps, making it easier to make plans for mechanics where the arena changes.
- Added a new arena preset for Arcadion M12. Updated an existing M12 preset to have more horizontal padding so it lines up with the new preset if you use both in one plan.

## June 7, 2026

- Changed arrow, line stack, and line knock away objects to have an origin position, direction, length, and width instead of being a rectangle centered on the position.
- Changed line stack, line knockback, and line knock away objects to have an option to show or hide the background fill.
- Adjusted the default appearance for arrows from red to white and with shorter length.

## June 6, 2026

- Added some new target indicator icons.
- Updated the share dialog to provide some other workarounds for very large share links.

## May 29, 2026

- Made the objects and icons panels fully keyboard accessible. Objects can now be focused, and pressing `Enter` now creates the focused object in the center of the arena.
- Double clicking an object now creates it in the center of the arena.

## May 23, 2026

- Added numbered role icons, the pure/barrier healer icons, & the Beastmaster icon.
- Split the icons UI into two tabs to support the new icons.

## May 22, 2026

- On supported browsers (just Chromium-based browsers I think), objects can now be copied from one tab and pasted into another.
- Fixed an issue where eye objects didn't redraw when hiding/unhiding or toggling look toward/away.

## May 18, 2026

- Switched party icons to new images based on the strategy board.

## April 6, 2026

- Added another arena preset for Arcadion M12.

## March 14, 2026

- Added arena preset for Arcadion M12.

## March 1, 2026

- Added an option to link an object's position to a parent object, so moving the parent also moves the children. Contributed by @Aygox-XIV.
  - Dropping a marker or buff/debuff icon onto a party object will automatically link its position.
- Added an option to link an object's rotation so it always faces another object, optionally with an angle offset. Contributed by @Aygox-XIV.
- Fixed some hotkeys not appearing on the help page. Contributed by @superjump22.

## February 15, 2026

- Added arena presets for Arcadion M11.

## October 26, 2025

- Dragging an object will now move all selected objects with it.
- Fixed an issue where the counter orbs in a stack marker were not hidden when the object was hidden.
- Fixed an issue where the hitbox for selecting an enemy object was a square instead of a circle.

## October 19, 2025

- Hovering the mouse over an object in the scene list now highlights that object in the scene.
- Opacity sliders now update the undo history only once per adjustment with mouse input.
- Text controls now reflect updates in the scene immediately but only update the undo history when they lose focus.

## October 7, 2025

- Added `Ctrl+Shift+Z` as an alternative redo shortcut.

## September 29, 2025

- Dragging an object now updates the positions of tethers attached to it. Based on work originally done by @Aygox-XIV.

## September 13, 2025

- Migrated to React 19. Everything seems to be working, but please [let me know](https://github.com/joelspadin/xivplan/issues) if something is broken.
- Added support for loading a plan via URL parameter.
  - Navigate to `https://xivplan.netlify.app/?url=` followed by a URL to an .xivplan file. The server must serve the raw JSON file without wrapping it in an HTML page.
- Added a dismiss button to all toast notifications.

## Jun 28, 2025

- Added a control to change a "look away" marker into a "look towards" marker.
- Added a control to set the number of players required in a stack AOE.
- Fixed parts of tether arrow heads getting cut off. Contributed by @Tanimodori.

## Jun 25, 2025

- Updated the appearance of meteor/tower objects to have more space between the pillars and arrange the pillars for a 3-stack in a triangle.
- Updated the player count selection for meteor/tower objects to be easier to use.
- Added an option to change the orientation of polygon objects so that a side faces upwards instead of a point.
- Added a hotkey so objects' positions can be locked/unlocked with the `L` key.

## Jun 23, 2025

- Added a mirrored preset for Arcadion M8.

## Jun 22, 2025

- Added a control to change the outline color of text.
- Added a control to hide the text outline or replace it with a shadow.
- Updated the appearance of color controls so the color picker button is inside the input field's border.
- Adjusted the light theme to be a bit less red.
- Changed the arena background color to be the same regardless of light or dark theme. This will be made customizable later.
- Recreated many arena background images and object icons as SVGs.
  - This also fixes an issue where sometimes the icons in the scene panel were a slightly wrong color.
- Arrow, text, and tether icons are now colored to match the object color in the scene panel.
- Added icons for drawing objects in the scene panel.
- Added a color swatch that matches the arena floor color to the color control in the properties panel.
- Fixed an issue where the outer 1 px of the background image was cut off when the arena shape was set to "none".
- A drop shadow is now applied to the background image when the arena shape is set to "none".
  - This provides a consistent style to the other arena shapes when there are multiple platforms.

## Jun 14, 2025

- Fixed shortcut keys for creating tethers.
- Updated all object types to support transparency.
- Objects can now be shown/hidden with the `H` key, clicking the button next to the opacity slider, or clicking the button on the item in the scene list.

## Jun 10, 2025

- Added an enemy ring type that shows the full circle ring with a direction indicator.
- Added an option for hiding the arena background.
- Added arena presets for Arcadion M6.
- Added a remaining arena preset for Arcadion M7.
- Added arena presets for Arcadion M8.
- Fixed an issue where enemy rings were slightly larger than the specified radius.

## Apr 28, 2025

- Added arena presets for some parts of Arcadion M7.

## Mar 30, 2025

- Added an options menu to the screenshot button with options to increase the screenshot resolution.
- Fixed arc objects not supporting hollow style
- Changed the minimum arena padding to 0

## Mar 23, 2025

- Angle and rotation fields now support typing in values with one decimal place.

## Mar 19, 2025

- Fixed searching for statuses with spaces in their names.

## Dec 16, 2024

- Fixed an issue where typing into the line zone width/height fields didn't work.
- Fixed an issue where object positions weren't rounded to integers when the OS display scaling was set to a value other than 100%.

## Nov 30, 2040

- Added an option to display tick marks, similar to those used in ultimates, around the edge of the arena.

## Oct 27, 2024

- Changed the line AOE object to pivot about one end, making it easier to place lines that originate from a point.
  - Line AOEs in existing plans will continue to behave like rectangle AOEs.
- Added `Ctrl+Shift+V` to paste objects in their original locations.
  - This can be useful when copying objects between steps.
- Reduced the step size on the rotation control from 15 degrees to 5 degrees.
- Fixed `Esc` not cancelling confirmation prompts.

## Sep 8, 2024

- Added a control to adjust the spacing of moving AOE objects.
  - Changed the default spacing from 60% to 50%.
- Changed the minimum moving AOE trail length from 2 to 1.
- Reduced the step size on X and Y controls from 10 to 1.
- Reduced the step size on width and height controls from 10 to 5.
- Added an arena preset for Arcadion M4.

## Sep 4, 2024

- Added an icon to represent either healer or tank.

## Aug 2, 2024

- Updated to the latest XIVAPI version for status search.

## Jul 29, 2024

- Added the current file name to the page header
- Fixed an issue where saving to a new file and pressing undo would revert to saving to the previous file.

## Jul 28, 2024

- Removed a grid from the Arcadion M3 arena preset that doesn't exist in the floor pattern.

## Jul 27, 2024

- Added arena presets for Arcadion M2, M3.

## Jul 20, 2024

- Added a color swatch that matches the dark theme background color

## Jul 19, 2024

- Arena presets associated with specific instances are now blurred and may have names adjusted or redacted to avoid spoilers.
  - Clicking a preset will reveal it.
  - Checking the "show all presets" checkbox will reveal all presets.
- Adjusted some arena presets for ultimates for even better visibility.
- Added an arena preset a unique arena in Dawntrail's second extreme trial.

## Jul 14, 2024

- Added a "duration" property to icon objects so you can now indicate the durations of status effects.

## Jul 9, 2024

- Added a screenshot button.

## Jul 4, 2024

- Adjusted some arena presets for ultimates for better visibility.

## Jul 3, 2024

- Added a "stacks" property to icon objects which have a stack counter, so you can now adjust the counter.

## Jun 29, 2024

- Added Viper, Pictomancer, and Blue Mage icons.

## Jun 25, 2024

- Fixed an issue where entering "0" on a spin button control did not change the value to 0.
- Fixed an issue where you could enter "NaN" or "Infinity" on a spin button control.

## Jun 23, 2024

- Added a file browser for opening local files.

## Jun 22, 2024

- Added a way to reorder steps.
- The step selector now properly wraps when there are too many steps.
- Fixed an issue where hotkeys could still affect the scene when a modal dialog was open.

## Jun 21, 2024

- Added an option to download an .xivplan file.
- Added support for dropping .xivplan files onto the app to open them.

## Jun 20, 2024

- Fixed an issue where all property controls could appear when nothing was selected.

## Jun 13, 2024

- Added initial support for opening and saving local files.
- If the site is installed as a PWA, it can directly open .xivplan files.

## Nov 19, 2023

- Added an opacity slider to enemy objects.

## Aug 29, 2023

- Added a language selector for status search.

## Aug 21, 2023

- Added a way to share a plan encoded in a URL. Contributed by @Envian.

## Jul 27, 2023

- Added a regular polygon zone.

## Jun 3, 2023

- Added support for editing properties on multiple objects at once.

## May 30, 2023

- Added support for custom radial grids.
