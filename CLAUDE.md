# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

There is no build, package manager, linter or test suite. `index.html` loads the component from jsDelivr (the `main` branch on GitHub, cached), so it does not show local edits. To check a change to `teru-teru-bozu.js`, temporarily point the demo's `<script src>` at the local file.

## Constraints

The `<teru-teru-bozu>` web component ships as one file, `teru-teru-bozu.js`, that users copy into their own sites. Keep it dependency-free with no build step, and loadable by a classic `<script>` tag (an IIFE, not an ES module) so it also works from `file://`.

## Architecture

- The shadow DOM template in `teru-teru-bozu.js` holds all the CSS and inline SVG. It is built once and cloned per instance.
- `wet` is styled purely in CSS through `:host([wet])`. Only `wind` is in `observedAttributes`, because JavaScript has to turn it into the `--sway` and `--pace` variables that drive the swing animation.
- `--bozu-*` CSS variables are the public styling API. The template maps them to internal variables so the wet state can swap in its own values.
- Accessibility defaults (`role="img"`, `aria-label`) are skipped when the author has already set `role` or `aria-hidden`. Reduced motion disables the swing, the drips and the transitions.

`index.html` is the demo page. Its controls set the component's properties and styles, and regenerate the copyable snippet shown on the page.

`README.md` documents the public API (attributes, properties, CSS variables, accessibility behaviour). Update it when any of these change, along with the demo if it exposes them.
