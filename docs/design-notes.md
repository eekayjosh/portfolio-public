# Portfolio design notes

This document records interaction and visual decisions that are more detailed than the project overview in `README.md`.

## Hero interactions

- Supporting hero copy softens on hover and can be toggled with a tap on touch-sized layouts.
- The role line rotates through the defined hero roles.
- The local time control uses Geist Mono styling, emphasizes the active AM/PM period, and opens a timezone popover on hover, focus, or tap.
- The time popover uses the same blurred-background treatment as the mobile navigation overlay.

## Hero buttons

- The primary and secondary buttons use staggered per-letter roll text.
- The primary button has the availability dot and a one-shot six-icon flyout.
- The flyout uses three paired local Vuesax linear assets: hierarchy, message programming, and Figma.
- Each icon launches from the button body toward a distinct left or right endpoint. The message-programming pair has an explicit center-to-edge motion and holds its opacity through most of the travel before fading near the end.

## Icon convention

Interface icons are stored locally in `public/assets/icons/` as outline SVGs. New interface icons should follow the existing local Vuesax asset convention and be sized to the surrounding text line height.
