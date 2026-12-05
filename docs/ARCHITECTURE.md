# Morgana Cards Architecture

## Overview

Morgana Cards is a personal Home Assistant custom-card library built with Lit.

The library is intended to provide reusable, lightweight, maintainable Home Assistant controls without depending heavily on Home Assistant private frontend internals.

It also contains narrowly scoped global modules for dashboard-level behavior
that cannot be implemented by a visible card. Such modules are initialized by
the main bundle entrypoint and must be idempotent.

The generated bundle is:

```text
dist/morgana-cards.js
```

Home Assistant loads this bundle as a JavaScript module.

---

# Design principles

The project should follow these rules:

* Prefer simple, readable and maintainable code.
* Use Lit for rendering and reactive state.
* Lit is bundled with the library.
* Use `ha-card` as the outer Home Assistant card element.
* Stable Home Assistant `ha-*` components may be used when useful.
* Avoid depending on private or fragile `hui-*` components.
* Avoid Shadow DOM traversal and styling Home Assistant internals.
* Do not use `card-mod` internally.
* Home Assistant or the parent layout controls the external size of the card.
* Morgana Cards controls the internal layout of its elements.
* Avoid fixed `min-height` or `min-width` values on the card that could cause overflow.
* Use CSS custom properties for visual values that users may want to customize.
* Keep mode-specific code isolated from the generic card implementation.
* Do not put switch-specific or pushbutton-specific behavior into the generic card unless strictly necessary.

---

# Main card

The generic interactive card is:

```text
mo-control-card
```

YAML example:

```yaml
type: custom:mo-control-card
mode: switch
entity: input_boolean.example
layout: text-row
text: Kitchen
icon: mdi:countertop
```

The purpose of `mo-control-card` is to provide a common shell that can host different interactive controls.

The `mode` configuration determines which interactive control is rendered.

Currently supported modes are:

```text
switch
pushbutton
climate
select
icon
timer
```

Additional modes may be added in the future.

---

# Main concepts

Two configuration concepts must remain separate:

## Mode

`mode` determines **what interactive control is displayed and how it behaves**.

Examples:

```yaml
mode: switch
```

```yaml
mode: pushbutton
```

Future examples may include sliders, selectors or other controls.

## Layout

`layout` determines **how the common content and the control are arranged**.

Currently supported layouts:

```text
no-text
text-row
text-column
```

The mode and layout are independent.

For example:

```yaml
mode: switch
layout: text-row
```

and:

```yaml
mode: pushbutton
layout: text-row
```

must use the same common text/icon layout while rendering different controls inside the control area.

---

# Project structure

The relevant source structure is:

```text
src/
├── index.js
├── cards/
│   ├── utils.js
│   │
│   └── mo-control/
│       ├── card.js
│       ├── template.js
│       ├── style.js
│       │
│       └── modes/
│           ├── index.js
│           │
│           ├── switch/
│           │   ├── logic.js
│           │   ├── template.js
│           │   └── style.js
│           │
│           └── pushbutton/
│               ├── logic.js
│               ├── template.js
│               └── style.js
```

Responsibilities must remain clearly separated.

---

# `card.js`

`card.js` owns the Home Assistant and Lit integration.

Its responsibilities include:

* defining `MoControlCard`;
* defining Lit reactive properties;
* receiving `hass`;
* receiving and normalizing the card configuration;
* rendering the common template;
* exposing `getGridOptions()`;
* exposing the graphical Home Assistant configuration form;
* exposing `getStubConfig()`;
* delegating control activation to the selected mode;
* deciding whether a Home Assistant update requires rendering by delegating to the selected mode.

It should not contain the implementation of a switch or pushbutton.

Important Lit properties include:

```js
hass
config
preview
_previewState
```

`_previewState` is mode-owned preview storage. Timer mode uses an object so its
duration choice and boolean switch simulation can coexist.

The default configuration should normalize at least:

```js
mode: config.mode ?? 'switch'
layout: config.layout ?? 'no-text'
```

---

# Common template

`template.js` renders only elements shared between all modes.

Its conceptual structure is:

```html
<ha-card class="layout-name">

  <div class="text-container">
    <ha-icon class="text-icon"></ha-icon>
    <span class="text"></span>
  </div>

  <div class="control-container">
    <!-- selected mode renders here -->
  </div>

</ha-card>
```

The actual control is produced by:

```js
renderControl(card)
```

from:

```text
modes/index.js
```

The common template must not contain switch-specific or pushbutton-specific markup.

The `<ha-card>` should normally only receive layout classes such as:

```text
no-text
text-row
text-column
```

Do not assign the raw mode name as a class to `ha-card`.

For example, avoid:

```html
<ha-card class="text-row switch">
```

because mode class names can collide with control-specific classes such as:

```css
.switch
```

If a mode-specific class is ever required on the outer card, it must be namespaced, for example:

```text
mode-switch
```

but it should only be added when actually needed.

---

# Common layout

The `mo-control-card` host is a full-height flex container with vertically
centered content. Its single `ha-card` child retains the layout-specific flex
or grid formatting context described below; changing the host display does not
replace the internal `no-text`, `text-row`, or `text-column` layouts.

The common `style.js` defines only styles shared by every mode.

It is responsible for:

* `:host`;
* `ha-card`;
* `no-text`;
* `text-row`;
* `text-column`;
* `.text-container`;
* `.text`;
* `.text-icon`;
* `.control-container`.

It must not define:

* switch background;
* switch thumb;
* switch symbols;
* pushbutton appearance;
* pushbutton feedback;
* mode-specific colors.

Those belong inside each mode.

---

# Layout behavior

## `no-text`

Only the interactive control is displayed.

Conceptually:

```text
[ control ]
```

No text or text icon is rendered.

## `text-row`

Text content is aligned on the left and the control on the right.

Conceptually:

```text
[ icon ] Text                         [ control ]
```

The icon and text form a single `.text-container`.

## `text-column`

Text content is centered above the control.

Conceptually:

```text
       [ icon ] Text

          [ control ]
```

The complete icon + text group is centered.

---

# Common icon and text

The normal configuration property:

```yaml
icon:
```

represents the icon displayed next to the text.

Its default size is `25px` and may be customized with
`--mo-control-text-icon-size`.

It is unrelated to any icon drawn inside a control.

If no normal `icon` is configured, no placeholder or empty spacing should be rendered.

The normal text is configured through:

```yaml
text:
```

`text` and the normal `icon` are used by timer mode's dedicated layout. In all
other non-icon modes they are useful only with:

```text
text-row
text-column
```

The Home Assistant configuration editor should hide these fields when:

```yaml
layout: no-text
```

using conditional form visibility.

---

# Mode router

`modes/index.js` is the central router between `MoControlCard` and individual control modes.

It exposes the mode-independent functions required by the card.

Conceptually:

```js
renderControl(card)
activateControl(card, event)
shouldModeUpdate(card, oldHass)
```

It also exports the styles required by the available modes.

Conceptually:

```js
export const modeStyles = [
  switchStyle,
  pushbuttonStyle,
];
```

`MoControlCard` combines common and mode styles:

```js
static styles = [
  cardStyle,
  ...modeStyles,
];
```

Adding a new mode should normally require changes primarily inside:

```text
modes/
```

and a small addition to the router and configuration form.

---

# Switch mode

The switch implementation lives entirely under:

```text
modes/switch/
```

## Switch behavior

The switch is associated with:

```yaml
entity:
```

The entity is considered ON when:

```js
state.state === 'on'
```

Pressing the switch normally calls:

```text
homeassistant.toggle
```

for the configured entity.

The generic `MoControlCard` must not directly perform this toggle.

The call belongs to:

```text
modes/switch/logic.js
```

---

# Switch preview behavior

When Home Assistant renders the card in preview/edit mode, clicking the switch must not execute a real Home Assistant service.

Instead it simulates the state locally.

The meaning of `_previewState` is:

```text
undefined
    no manual interaction has happened in preview yet

false
    simulated OFF

true
    simulated ON
```

When preview begins and an entity exists, the real entity state may initially be displayed.

If no entity exists, preview defaults visually to OFF.

Changing entity or mode should reset `_previewState`.

---

# Switch rendering

The switch template belongs in:

```text
modes/switch/template.js
```

The main interactive element is a native button:

```html
<button type="button" class="switch on/off">
```

It should expose appropriate accessibility information such as:

```text
aria-label
aria-pressed
```

The control contains a square thumb.

The thumb should remain square:

```css
aspect-ratio: 1 / 1;
```

The switch itself currently uses a configurable aspect ratio rather than the golden ratio.

The golden ratio is not a design requirement.

Current default aspect ratio:

```text
1.8
```

Visual quality and consistency take priority over mathematical proportions.

---

# Switch styling

All switch-specific styling belongs in:

```text
modes/switch/style.js
```

Switch-specific CSS variables use the prefix:

```text
--mo-switch-
```

Examples include:

```text
--mo-switch-bkg-color
--mo-switch-border-radius
--mo-switch-transition-time
--mo-switch-thumb-off-color
--mo-switch-thumb-on-color
--mo-switch-symbol-off-color
--mo-switch-symbol-on-color
--mo-switch-symbol-width
```

The per-card `active_color` configuration takes precedence over
`--mo-switch-thumb-on-color`. The theme variable is used only when the card
does not define `active_color`.

The switch background currently uses a partially transparent neutral gray.

Alpha should be encoded directly into the color when only the background should be transparent.

For example:

```css
#65656533
```

means approximately 20% alpha.

Avoid applying:

```css
opacity:
```

to the entire control when child elements should remain fully opaque.

---

# Switch update optimization

Home Assistant may assign a new `hass` object frequently.

The card should avoid unnecessary Lit renders.

For switch mode, a re-render is needed when the configured entity object changes.

Conceptually:

```js
oldHass.states[entity] !== card.hass.states[entity]
```

Comparing the whole entity object is intentional because it also catches relevant attribute changes.

Mode-specific update decisions belong in:

```js
shouldModeUpdate()
```

rather than being hard-coded into `MoControlCard`.

---

# Pushbutton mode

The pushbutton implementation lives under:

```text
modes/pushbutton/
```

Pushbutton does not represent an ON/OFF entity state.

Pressing it executes a configured Home Assistant UI action.

The action configuration property is:

```yaml
tap_action:
```

The Home Assistant action system should be used rather than implementing service calls manually whenever possible.

Pushbutton logic dispatches the Home Assistant:

```text
hass-action
```

event.

---

# Pushbutton control icon

Pushbutton has a second icon configuration property:

```yaml
button_icon:
```

This is different from:

```yaml
icon:
```

The distinction is:

```text
icon
    icon displayed next to the normal card text

button_icon
    icon displayed inside the pushbutton control
```

`button_icon` is only relevant when:

```yaml
mode: pushbutton
```

The configuration editor should hide it in other modes.

If no `button_icon` is configured, no fake placeholder icon should be rendered.

The pushbutton icon is centered inside the control.

Default pushbutton icon color:

```text
#000000
```

---

# Pushbutton feedback

Pressing the pushbutton should provide immediate visual feedback.

There are two feedback mechanisms.

## Physical press feedback

While the pointer is physically pressing the control, a short scale animation may be used.

Example:

```css
transform: scale(0.94);
```

This provides immediate tactile-style feedback.

## Action feedback

After activation, the pushbutton background changes temporarily to:

```text
#FFC107
```

The feedback remains visible for:

```text
3000 ms
```

After 3 seconds the button returns to its normal background.

The icon remains:

```text
#000000
```

during the feedback state.

The transition between normal and feedback colors should be short and smooth.

Pushbutton feedback logic belongs inside:

```text
modes/pushbutton/
```

and should not introduce pushbutton-specific state into `MoControlCard` unless necessary.

A mode-local mechanism such as a `WeakMap` may be used to track temporary feedback timers.

Repeated presses should restart the feedback timeout rather than create conflicting timers.

---

# Pushbutton preview behavior

In Home Assistant preview/edit mode:

* pressing the button should display the normal visual feedback;
* the real Home Assistant action must not execute.

This allows the user to test the visual behavior safely in the card editor.

---

# Climate mode

The climate implementation lives entirely under:

```text
modes/climate/
```

It requires a `climate` entity and displays `current_temperature` as measured
feedback and `temperature` as the target setpoint. Separate decrement and
increment buttons change the target by the configured `step` (default `0.1`)
degrees through `climate.set_temperature`; `min_temp` and `max_temp` constrain the requested
value when supplied by the entity. An icon beside the setpoint represents the
current `hvac_action`, falling back to the entity's HVAC mode when necessary.
When the HVAC mode is `off`, the setpoint value and its adjustment buttons are
hidden while their layout space is preserved.

In preview mode, temperature changes are simulated locally and no Home
Assistant service is called. Climate-specific visual variables use the
`--mo-climate-` prefix. Climate rendering, service logic, and styling remain
isolated from the common text layouts and from the switch and pushbutton modes.

---

# Select mode

The select implementation lives under `modes/select/`. It requires an
`input_select` or `select` entity, renders the values in its `options` attribute
through a native select control, and calls that entity domain's `select_option`
service when the user chooses a value. If `unit_of_measurement` is present, it
is appended only to the visible option labels, leaving the raw values unchanged.
Preview interaction remains local and does not call a service. Its visual
variables use the `--mo-select-` prefix.

---

# Timer mode

The timer implementation lives entirely under `modes/timer/`. Its primary
`entity` belongs to the `timer` domain. A required `switch_entity` belongs to
`automation`, `input_boolean`, or `switch` and is toggled independently through
`homeassistant.toggle`.

Timer mode owns a dedicated single-row layout instead of combining the common
`no-text`, `text-row`, or `text-column` arrangements. A flexible status region
contains the configured icon and text, remaining-time label, and progress bar.
A native select and switch sit to its right. The select deliberately reuses the
`select-control` styling, and the switch reuses the complete normal switch
markup and styling, guaranteeing the same default `84px` by `46px` dimensions.
The outer `ha-card` remains transparent.

`timer_durations` is a non-empty list of positive seconds or `HH:MM:SS` values.
Its presets cover 1 minute, 2 through 16 minutes in 2-minute steps, 20 through
60 minutes in 10-minute steps, and 90 through 300 minutes in 30-minute steps.
The current entity duration is also shown when it is not configured explicitly;
all resulting options are deduplicated and sorted by increasing duration.
Selecting a duration calls `timer.start` with that value. The mode then restores
the previous operating state: active remains active, idle is cancelled again,
and paused is paused again. The native timer integration does not expose a
separate service for persistently editing an idle helper's configured default.

Active remaining time is derived from `finishes_at`, because the entity's
`remaining` attribute does not count down continuously while active. A
mode-local `WeakMap` interval requests a render once per second only for active,
connected timer cards and releases itself after disconnection or a mode change.
Paused timers read `remaining`; idle timers show `duration`. Progress is the
remaining-to-total ratio. Both timer and switch entity objects participate in
the mode's selective Home Assistant update check. After rendering an `on` to
`off` transition of `switch_entity`, the mode cancels an active timer; this also
covers state changes originating outside the card. The off-state progress fill
inherits the switch thumb's off color by default.

Preview stores `{ duration, switchOn }` in `_previewState` and never calls a
service. Timer-specific visuals use `--mo-timer-*`; the two right-hand controls
continue to use `--mo-select-*` and `--mo-switch-*`.

---

# Icon mode

The icon implementation lives entirely under `modes/icon/`. It renders a
native transparent button containing only the Material Design icon configured
through `icon`; common text content is suppressed regardless of `layout`. The
icon defaults to `40px` and `#9e9e9e`, exposed as `--mo-icon-size` and
`--mo-icon-color`. There is no background, border, radius, or shadow.

An optional `tap_action` uses the same Home Assistant `hass-action` event model
as pushbutton without importing pushbutton-specific feedback behavior. Without
an action the icon remains visible and the native button is disabled. Preview
never dispatches the real action. Icon rendering, action logic, and styles
remain isolated under the mode directory.

---

# Home Assistant configuration editor

The card uses the built-in graphical configuration form exposed through:

```js
static getConfigForm()
```

Avoid implementing a custom editor unless the built-in form can no longer represent the required configuration cleanly.

The current main fields are conceptually:

```text
mode
entity
layout
text
icon
tap_action
button_icon
switch_entity
timer_durations
disable
invisibility
```

All supported fields remain visible so the same schema works reliably both in
Home Assistant's direct card editor and when embedded inside another graphical
editor such as a Morgana container card. Mode- or layout-specific helpers explain when a
field is used.

`entity` is required by switch mode and is the timer entity in timer mode, but
may not be necessary for pushbutton mode. `switch_entity` and `timer_durations`
are used only by timer mode.

Do not artificially require an entity for pushbutton when the configured action already contains its own target.

---

# Grid sizing

Home Assistant should control the external dimensions of the card.

Use:

```js
getGridOptions()
```

to provide recommended and minimum dimensions when the card is used in Home Assistant Sections.

Current layout concepts are approximately:

```text
no-text
    compact single-row card

text-row
    wider single-row card

text-column
    taller card, normally two rows

timer
    full-width single-row card with a recommended 12-column allocation
```

`getGridOptions()` may eventually become mode-aware if different controls require different minimum sizes.

Do not enforce those minimum dimensions through hard-coded CSS such as:

```css
min-height: 56px;
min-width: 150px;
```

on the card itself.

Doing so could cause overflow when the card is placed inside custom CSS Grid layouts.

---

# Disabled control conditions

`mo-control-card` accepts a `disable` object. Its required `condition` property
is a boolean or a nested expression using `all`, `any`, and `not`. Leaf
conditions contain an `entity` and a `state`; the state may be a scalar or a
list. The common card evaluates this expression and tracks every referenced
entity in `shouldUpdate()`.

Activation must be rejected by the common card when disabled, while each native
mode button also receives its `disabled` property for accessibility. Only the
`.control-container` is faded through `--mo-control-disabled-opacity`; normal
text and its icon must remain visually unchanged. A fully opaque black `mdi:lock`
indicator is layered over the control's top-right corner when the static YAML
boolean `disable.showicon` is `true` (the default), using the common
`--mo-control-disabled-icon-color` and `--mo-control-disabled-icon-size`
variables. Disable evaluation and its indicator belong in the common card
because they apply to every mode.

# Card invisibility conditions

`mo-control-card` accepts an `invisibility` object. Its required `condition`
property uses the same boolean and nested condition syntax as `disable`, and
all referenced entities are tracked by `shouldUpdate()`. Its optional
`freespace` property is a static YAML boolean that defaults to `true`.

When invisible with `freespace: true`, the card host uses `display: none` and
does not occupy layout space. With `freespace: false`, it uses
`visibility: hidden`, preserving the space allocated by the parent layout.

Internal controls should adapt to the available space.

---

# Height and overflow

The card is frequently used inside:

```text
custom:layout-card
custom:grid-layout
```

The card must avoid introducing overflow.

In particular:

* avoid unnecessary fixed heights;
* avoid minimum external dimensions in CSS;
* use `box-sizing: border-box`;
* respect the parent's allocated dimensions.

The Home Assistant/layout-card variable:

```text
--masonry-view-card-margin
```

may introduce margins around cards and can cause small overflows when grid rows consume exactly 100% of the available height.

The user's dashboard currently sets:

```text
masonry-view-card-margin: 0px
```

at theme level and controls spacing explicitly through grid gaps.

Morgana Cards should not compensate internally for external layout-card margins.

---

# CSS variable naming

Generic card variables use:

```text
--mo-control-
```

Mode-specific variables use mode-specific prefixes.

Examples:

```text
--mo-switch-
--mo-pushbutton-
```

Common values must not use a switch-specific prefix.

Likewise, switch-specific values should not be placed in the generic `style.js`.

---

# Naming conventions

The custom element is:

```text
mo-control-card
```

YAML usage is:

```yaml
type: custom:mo-control-card
```

The JavaScript class is:

```text
MoControlCard
```

Mode names should remain simple configuration values:

```text
switch
pushbutton
```

Control-specific DOM classes may use:

```text
switch
pushbutton
```

Do not assign these raw mode names to unrelated outer elements where CSS collisions could occur.

---

# Card registration

`src/index.js` imports and registers the card.

It should also register the card in:

```js
window.customCards
```

so it appears in the Home Assistant card picker.

The picker configuration should include:

```text
type: mo-control-card
preview: true
```

Registration should avoid duplicates.

---

# Global modules

Global, non-card behavior lives under `src/modules/` and is imported once from
`src/index.js`. A module must guard its initialization on `window` so accidental
duplicate bundle loads do not register duplicate observers or styles.

`sections-background.js` enhances Home Assistant Sections Views without a
placeholder card or card-mod. It scans the composed tree of open shadow roots,
observes each discovered root with a `MutationObserver`, and processes newly
added subtrees. A lightweight `location-changed` listener schedules an
additional composed-tree scan after SPA navigation. If a newly connected
`hui-sections-view` has not attached its shadow root yet, a short bounded retry
sequence handles asynchronous custom-element setup; there is no continuous
polling.

Each Sections View shadow root receives at most one style identified by
`mo-sections-background-style`. The style gives `.wrapper` the secondary
background, covering both content and external padding, and uses an absolutely
positioned `.content::before` grid child on `grid-column: 1 / 2` for the
first-column background. A per-view `ResizeObserver` measures the actual
distances from `.content` to the top, bottom, and inline-start edges of
`.wrapper`. Those distances become internal CSS variables that extend the layer
through padding and any residual viewport space introduced by kiosk/fullscreen
layouts. Window resize and fullscreen events also schedule a composed-tree scan
and immediate remeasurement. Because the pseudo-element is removed from normal
layout, it cannot affect section auto-placement. Its grid-line placement follows
the actual responsive track and excludes the internal gap after the first
column. The module applies four independent physical padding overrides.
`--mo-sections-row-gap_top` and `--mo-sections-row-gap_bottom` control the top
and bottom padding of `.container`; `--mo-sections-column-gap_left` and
`--mo-sections-column-gap_right` control the left and right padding of
`.wrapper`. Complete padding shorthands prevent an old side value from
surviving, while the `:host .wrapper` and `:host .container` selectors provide
enough specificity to override Home Assistant's own shorthand rules without
using `!important`. Each value falls back to Home Assistant's native
`--row-gap` or `--column-gap`, while those native variables continue to control
spacing between the Sections tracks. The module variables are:

```text
--mo-sections-first-column-background
--mo-sections-rest-background
--mo-sections-row-gap_top
--mo-sections-row-gap_bottom
--mo-sections-column-gap_left
--mo-sections-column-gap_right
```

The secondary fallback is `--primary-background-color` and the first-column
fallback is the effective secondary background, producing a uniform default.

This module is an intentional exception to the general rule against styling
Home Assistant internals. It depends on the open shadow root of
`hui-sections-view` and its `.content` CSS Grid, as explicitly required for this
dashboard-level feature. Missing or changed internals are handled as a no-op.

---

# Shared utilities

Shared utilities used by multiple cards or modes live outside individual modes.

For example:

```text
src/cards/utils.js
```

A development logger may be exposed from this file.

Mode-specific helpers should remain inside their mode folder unless they are genuinely shared by multiple controls.

---

# Build

The project uses Rollup.

The main source entry point is:

```text
src/index.js
```

The generated bundle is:

```text
dist/morgana-cards.js
```

Normal development commands are provided through `package.json`.

---

# Text card

`mo-text` is a non-interactive display card. It requires at least one of
`icon`, `text`, or `entity`; omitted elements are not rendered. The icon and
fixed text start on the left, while the formatted entity state ends at the
right edge. Each element exposes independent horizontal and vertical alignment
configuration using `start`, `center`, `end`, or `stretch`.

The default font is `--ha-font-family-body`. The `size` configuration defaults
to `20px` and controls both text and icon size. The icon may be sized
independently with `--mo-text-icon-size`; when unset, it follows `size`. Its
container and `ha-icon` box explicitly center the glyph so it remains vertically
aligned with the text at every size. The default color is
`--primary-text-color`. Background, border, shadow,
spacing, typography, and icon appearance use `--mo-text-*` variables. The card
is transparent, borderless, and shadowless by default.

Entity values default to `entity_format: state`, which delegates to Home
Assistant's normal state formatter. With `entity_format: relative`, both
`entity` and `reference_time_entity` must expose ISO 8601 timestamps with a
time-zone offset. The card calculates the browser/reference clock offset each
time the reference entity changes and shifts the target timestamp by that
offset before passing it to the stable `ha-relative-time` component. The
relative label therefore follows Home Assistant's localization and refresh
cadence while remaining anchored to the reference entity rather than to the
browser wall clock.

All `mo-text` entity output uses `-` as its neutral invalid-value placeholder.
This covers missing entities, `unknown` and `unavailable` states, empty normal
formatted values, and invalid target or reference timestamps in relative mode.

The shared invisibility utilities live directly under `src/cards/` and are used
by `mo-control-card`, `mo-text`, and `mo-picture`. All three cards support
identical `invisibility.condition` and `invisibility.freespace` behavior.

---

# Navbar card

`mo-navbar` is a dedicated vertical navigation control under
`src/cards/mo-navbar/`. It is implemented directly rather than by composing
`mo-grid` and `mo-text`: the rows share one selected numeric state, keyboard
focus behavior, selection animations, and one service-call boundary, so nested
cards would add coordination without preserving a useful independent concern.

The card requires a writable `input_number`, `number`, or `counter` entity and
a non-empty `items` array. Every item contains required `text`, `icon`, and a
unique finite numeric `value`. Selecting an item calls the entity domain's
`set_value` service with no additional Home Assistant action or navigation
event. `counter` values are integers. Only a change to the configured entity
object requires a render after normal Home Assistant state updates.

Rows are native buttons in a semantic navigation list aligned to the top-left.
Their default foreground is `#9e9e9e`; the selected row uses
`--primary-text-color`, translates right by `20px`, scales to `1.2`, and draws
a rounded `#FFC107` bar below only the label, matching `mo-tabs`. Rows default
to a `20px` vertical gap. Text defaults to `30px`, while the icon uses `1em` and
both elements are flex-centered so the icon follows the effective text size
without changing the row geometry or requiring positional offsets. The font follows
`--ha-font-family-body`, consistent with other Morgana cards. Visual variables
use the `--mo-navbar-` prefix.

The visual editor owns the repeatable items array and exposes item ordering,
text, icon, and numeric value without introducing nested card editors. Preview
selection is local and never changes the real entity.

---

# Graph card

`mo-graph` is a standalone numeric and boolean history card under
`src/cards/mo-graph/`.
Its concerns are split between configuration normalization, bounded Recorder
requests, resolution-aware reduction, SVG rendering, styling, and the visual
editor. It uses `history/history_during_period` for raw states and the Recorder
statistics metadata and period WebSocket commands for compatible sensors; it
does not import Home Assistant chart internals or a third-party chart
dependency. Statistics failures and entities without suitable mean or sum
metadata fall back to raw history.

The current viewport plus one full window on each available side is the
data-query boundary. Pan inside that buffer is rendered continuously without a
new request; approaching an edge refreshes the surrounding buffer in the
background. Duration changes reuse the same samples when the enlarged viewport
is already covered at an equal or finer data resolution, and request-version
checks discard stale responses. While
following the present, configured entity changes are appended locally and old
samples are pruned so Recorder is not queried on every state event. A
low-frequency clock advances the live time axis even when values do not change.
Leaving the present switches off that live-follow behavior until the user
navigates forward or resets the view. Only the live view adds a 10% future
gutter and clips traces at the data-window end; historical views use the full
time scale.

The graph uses a responsive SVG measured by `ResizeObserver`. Home Assistant or
the parent layout still controls external dimensions; the graph height is a
shrinkable flex basis rather than a fixed minimum. Pointer input distinguishes
a short click/tap, which places an interpolated inspection cursor, from a drag,
which pans the time window. The cursor stores its horizontal viewport ratio so
it remains fixed on screen and updates its timestamp and values during pan. A
toolbar toggle hides it or restores it at the center, while Reset clears it.
Cursor values use their measured SVG font height plus extra clearance as the
minimum distribution gap; leader lines connect displaced labels to their real
trace intersections. The cursor timestamp occupies the horizontal-axis label
band below the plot instead of competing with trace values inside it.
The visible-axis gutters are derived from the rendered SVG tick widths and
axis-title font thickness. Long localized values, units, and theme font-size
overrides therefore move the plot inward while preserving a fixed gap between
each title and its tick labels.

`optimize_data` defaults to `false`. In that mode all configured entities use
unreduced raw history, matching the original graph behavior. When enabled, the
visible duration divided by measured plot width defines the target time
resolution. Below five minutes per pixel the card requests raw history. At
coarser resolutions it chooses the logarithmically closest Recorder statistics
period from `5minute`, `hour`, `day`, `week`, `month`, and `year`. Statistics
rows use `mean` when available and otherwise `state`; min/max rows form a
translucent range envelope. Raw and statistical line samples are additionally
bucketed at the effective resolution, keeping the first, minimum, maximum, and
last point in temporal order. Thus a visible optimized trace is bounded to at
most four samples per horizontal pixel, while the larger in-memory bound also
covers the prefetch windows. Only visible samples plus their immediate boundary
neighbors are converted to SVG paths. Cached resolution is tracked alongside
time coverage, so zooming in or increasing plot width triggers a finer reload.
Visual variables use the `--mo-graph-` prefix.

In addition to the visible fixed-range left and optional right axes, the card
owns a non-rendered `hidden_axis` scale that defaults to `0–1`. Boolean states
are normalized as `true`/`on` = `1` and `false`/`off` = `0`, making that scale
suitable for binary overlays. An entity with `fill: true` adds an area path from
its trace to the plot bottom. Area paths are rendered together before every
line path with default opacity `0.5`, so later rendering always restores all
trace lines above overlapping fills.

---

# Tabs container

`mo-tabs` is a transparent container under `src/cards/mo-tabs/`. Its `tabs`
array contains objects with optional `name` and `icon` (at least one is
required) and a required `cards` array. Child cards are created through Home
Assistant's public card helpers and receive the current `hass` object.

The static `preload` option defaults to `true`. When enabled, every page stays
mounted and inactive pages are hidden without destroying their child cards.
When disabled, only the active page is mounted. Visual variables use the
`--mo-tabs-` prefix. The tab bar uses native buttons, ARIA tab semantics, and
keyboard navigation. The custom editor manages both tabs and nested card
editors without using private `hui-*` elements.

The active tab and page share the same translucent background by default, with
no gap between them. Tabs round only their top corners. Pages round all corners,
except that the top-left corner becomes square while the first tab is active so
the two surfaces read as one continuous region. Separate theme variables allow
all of these radii and the page background to be overridden.

Each tab exposes a `fill_container` boolean that defaults to `false`. When it is
enabled and that tab contains exactly one card, the wrapper anchors the child to
all four page edges. The decision belongs to the tab and never depends on the
nested card type. This gives an explicitly selected filling card a definite
available height without relying on percentage-height chains across custom
element shadow roots. Pages containing zero or multiple cards retain their
normal content-based flow.

---

# Grid container

`mo-grid` is a transparent layout container. It supports `columns`, `rows`,
`areas`, `padding`, `horizontal_alignment`, and `vertical_alignment`; child cards may
declare `mo-area`, `mo-horizontal_alignment`, `mo-vertical_alignment`, and
`mo-fill_container`.
All alignment properties accept `start`, `center`, `end`, and `stretch`.
Container alignments default to `start`. Every child has an outer wrapper that
always stretches to the complete assigned grid area and a bounded inner wrapper
positioned through `justify-self` and `align-self`. The card is placed inside
the inner wrapper, so cards that size their host to `100%` do not neutralize
`start`, `center`, or `end`. Child alignments override the global values on the
inner wrapper. Alignment must never shrink the outer wrapper because
percentage-sized children need the area's definite bounds.

`mo-fill_container` defaults to `false`. When enabled on a child, its alignment
wrapper stretches to the complete grid area and anchors the child to all four
edges. This explicit container-owned decision overrides both alignment values
and never depends on the nested card type.

The host, transparent `ha-card`, and internal grid always consume the complete
size supplied by the parent. There is no configuration switch for content-based
sizing. Parent containers provide a definite height when necessary, avoiding
cyclic percentage resolution across custom-element shadow roots.

The four `mo-` placement properties belong to the container and must be
removed before the remaining configuration is passed to Home Assistant's card
factory. Each child wrapper uses a single internal grid so its nested card
follows the wrapper size produced by the effective alignment properties.

`mo-grid` has no header or entity-display responsibilities and its `ha-card`
shell is always transparent, borderless, and
shadowless. Its visual editor manages the grid and delegates each nested card's
own configuration to that card's visual editor.

The optional card-level `padding` accepts a CSS padding value; numeric values
are interpreted as pixels. When present it sets `--mo-grid-padding` inline on
that `ha-card`, taking precedence over the inherited theme variable without
changing the theme or other grid instances.

Visual variables use the `--mo-grid-` prefix.

---

# Window container

`mo-window` owns background, border, padding, responsive header, and optional
entity-state display. It contains exactly one child under `card` and does not
implement grid tracks, named areas, or child placement properties.

The child defaults to the top-left and may be positioned with
`horizontal_alignment` and `vertical_alignment`. Both accept `start`, `center`,
`end`, and `stretch`. The visual editor delegates the nested configuration to
the child card's own editor.

The window's internal child wrapper always fills the available content area;
alignment is applied to the nested card inside that wrapper.

The outer `ha-card` uses two explicit grid tracks: `auto` for the optional
header and `minmax(0, 1fr)` for content. This guarantees that percentage-sized
nested containers resolve against the space remaining after the header rather
than against the window's complete Home Assistant allocation.

`fill_container` defaults to `false`. When enabled, `mo-window` anchors its child
to the content wrapper with absolute `inset: 0` sizing and forces stretch on both
axes. This explicitly avoids percentage and intrinsic sizing cycles across
nested custom-element shadow roots without inspecting the child type. Window
alignment settings continue to apply normally when filling is disabled.

Nesting `mo-grid` as the child of `mo-window` combines visual-shell and layout
responsibilities while keeping them independently configurable. Visual variables
use the `--mo-window-` prefix.

---

# Picture card

`mo-picture` is an image viewer under `src/cards/mo-picture/`. It requires
an entity from the `image` domain and renders the URL in its `entity_picture`
attribute with a native `<img>` element. It does not depend on Home Assistant
private frontend elements.

The host and transparent, borderless `ha-card` consume the complete allocation
provided by the parent. The image uses centered `object-fit: contain` at the
available width and height, preserving its intrinsic aspect ratio without
cropping. Any uncovered portion remains transparent. A missing image entity or
`entity_picture` produces an empty transparent surface.

Optional `text` occupies an `auto`-sized first grid row and is aligned to the
top-left. The image area occupies a separate `minmax(0, 1fr)` row below it, so
`object-fit: contain` is bounded by the remaining area rather than by the whole
card. The `size` configuration defaults to `20px`; numeric values are
interpreted as pixels, while CSS size strings pass through unchanged.

The card uses the shared invisibility validation, evaluation, and selective
update helpers. It rerenders only when its configured image entity or an entity
referenced by `invisibility.condition` changes. It deliberately has no visual
theme variables because its transparent, borderless surface and contain fitting
are fixed responsibilities.

---

# Camera card

`mo-camera` is a dedicated live-view card under `src/cards/mo-camera/`. It
requires a `camera` entity and renders it through Home Assistant's stable
`ha-camera-stream` component. It contains no labels or entity metadata.

The stream uses `contain` in both the normal card and fullscreen. It therefore
uses the maximum size allowed by the container while preserving its original
aspect ratio: its width, height, or both match the container without overflow
or cropping, and any unused area is black. A native button in the top-right
corner uses the browser Fullscreen API to enter
and leave fullscreen mode, including WebKit fallbacks, and listens for the
fullscreen change events so its icon also stays correct when fullscreen is
closed externally. Camera visual variables
use the `--mo-camera-` prefix; `--mo-camera-border` controls the complete card
border declaration and defaults to `none`; the corner radius remains enabled.

The optional `aspect_ratio` configuration accepts a positive number or a ratio
written as `width / height` or `width:height`. A `ResizeObserver` measures the
space assigned to the host. The card is centered and reduced to the largest
rectangle with the configured ratio that fits within those bounds; it is never
enlarged beyond them. The host remains the full parent allocation and has a
transparent background, so unused space outside the fitted card does not become
letterboxing. Fullscreen ignores the fitted dimensions and fills the viewport.
This explicit ratio avoids reading private internals of `ha-camera-stream`.

The `ha-camera-stream` element remains in normal layout flow and sets Home
Assistant's `--video-max-height` to `100%`, together with explicit percentage
size limits. Keeping it in flow prevents start-aligned parent grid items from
collapsing, while the limits prevent the player's viewport-based fallback
maximum height from overflowing the assigned grid row.

`mo-camera` enables a stream watchdog by default. It monitors media-time and,
when available, decoded-frame progress for every mounted card, including cards
hidden inside preloaded `mo-tabs` pages. After 30 seconds without either signal,
the card disconnects and recreates only its `ha-camera-stream`; repeated failures
use increasing restart delays, which reset after five healthy minutes. The
watchdog pauses when the complete browser document is hidden because Home
Assistant already owns that page-visibility lifecycle.

Home Assistant does not expose stream-progress events from `ha-camera-stream`.
The watchdog is therefore the narrow exception to the general Shadow DOM
traversal rule: it searches only below its own `ha-camera-stream` for an open
`video` element, never styles or mutates Home Assistant internals, and falls
back to controlled stream recreation when progress stops.

Home Assistant or the parent container remains responsible for the external
dimensions of `mo-camera`.

---

# Development workflow

Before performing structural changes:

1. Read this document.
2. Inspect the current implementation.
3. Preserve separation between common card code and mode-specific code.
4. Avoid broad refactors unless they provide a clear architectural benefit.
5. Prefer incremental changes that can be tested in Home Assistant.
6. Build the project after meaningful changes.
7. Report build errors rather than assuming the implementation works.

When adding a new mode, prefer the following workflow:

```text
modes/new-mode/
├── logic.js
├── template.js
└── style.js
```

Then update:

```text
modes/index.js
```

and expose only the necessary new configuration fields from:

```text
card.js
```

The common template and common styling should not need major changes simply because a new interactive control is added.
