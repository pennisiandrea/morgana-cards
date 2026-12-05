# Morgana Cards

Custom cards and dashboard enhancements for Home Assistant, built with Lit. The
library provides `mo-control-card`, `mo-grid`, `mo-text`, `mo-navbar`, `mo-graph`,
`mo-tabs`, `mo-window`, `mo-camera`, and `mo-picture`, plus a global Sections
View background module.

## Sections View background

When the library is loaded, its global background module automatically finds
every Home Assistant `hui-sections-view` and installs one deduplicated style in
its open shadow root. No placeholder card and no card-mod configuration are
required.

The secondary background covers the complete Sections wrapper, including its
outer padding. The first background is a non-layout pseudo-element placed on
the real CSS Grid track `grid-column: 1 / 2`, so it follows Home Assistant's
responsive column sizing and stops before the inter-column gap. It extends into
the real outer space measured between `.content` and `.wrapper`, while Home
Assistant's padding continues to keep sections away from the viewport edges.
The offsets are recalculated when the layout resizes, including browser
fullscreen and kiosk layouts.

Configure the backgrounds in a Home Assistant theme without the leading `--`,
following the usual theme-variable YAML convention:

```yaml
panel:
  mo-sections-first-column-background: "radial-gradient(circle at bottom right, #1B3A2B, #3A3A3A 80%)"
  mo-sections-rest-background: "#3A3A3A"
  mo-sections-row-gap_top: 20px
  mo-sections-row-gap_bottom: 10px
  mo-sections-column-gap_left: 10px
  mo-sections-column-gap_right: 10px
```

| Variable | Default | Description |
| --- | --- | --- |
| `--mo-sections-first-column-background` | Secondary Sections background | Background shorthand for the first main Sections column. Accepts colors, gradients, and images. |
| `--mo-sections-rest-background` | `var(--primary-background-color, transparent)` | Background shorthand for the complete Sections wrapper underneath the first-column layer, including its outer padding. |
| `--mo-sections-row-gap_top` | Home Assistant `--row-gap` | Gap between the top of the page and the Sections content. |
| `--mo-sections-row-gap_bottom` | Home Assistant `--row-gap` | Gap between the Sections content and the bottom of the page. |
| `--mo-sections-column-gap_left` | Home Assistant `--column-gap` | Gap between the left edge of the page and the Sections content. |
| `--mo-sections-column-gap_right` | Home Assistant `--column-gap` | Gap between the Sections content and the right edge of the page. |

The module is inactive when the current view is not a Sections View. It follows
SPA navigation and newly rendered open shadow roots through mutation observers.
It depends on the current Home Assistant internal names `hui-sections-view` and
`.content`; a future Home Assistant DOM rename will require updating the module.

## `mo-control-card`

A generic interactive control with switch, push-button, climate, select, icon,
and timer modes.

```yaml
type: custom:mo-control-card
mode: switch
entity: switch.desk_lamp
layout: text-row
text: Desk lamp
icon: mdi:desk-lamp
active_color: "#FFC107"
```

### Configuration

| Property | Possible values | Default | Description |
| --- | --- | --- | --- |
| `type` | `custom:mo-control-card` | Required | Home Assistant card type. |
| `mode` | `switch`, `pushbutton`, `climate`, `select`, `icon`, `timer` | `switch` | Control behavior and appearance. |
| `entity` | Home Assistant entity ID | None | Entity controlled or displayed. Required for switch and climate modes; in select mode it is required and accepts `input_select` or `select`; must be a `timer` entity in timer mode; optional context for a push button. |
| `layout` | `no-text`, `text-row`, `text-column` | `no-text` | Places no label, a label beside the control, or a label above it. Timer mode uses its own fixed single-row layout and ignores this property. |
| `active_color` | CSS color or RGB array, e.g. `[255, 193, 7]` | Mode theme fallback | Overrides `--mo-control-active-color` on this card. |
| `dynamic_size` | `true`, `false` | `false` | Adapts the control height to the space allocated by Home Assistant. |
| `text` | String | Empty | Label used by `text-row`, `text-column`, and the dedicated timer layout. |
| `icon` | Material Design icon | None | Icon beside `text`, in the timer status area, or as the only visible element in `icon` mode; this is not the push-button icon. |
| `tap_action` | Home Assistant action object | None | Optional action dispatched by `pushbutton` or `icon`; without it the control is non-interactive. |
| `button_icon` | Material Design icon | None | Icon inside a `pushbutton`. |
| `switch_entity` | `automation`, `input_boolean`, or `switch` entity ID | None | Required by timer mode; controlled by its right-hand switch. |
| `timer_durations` | Non-empty array of positive seconds or `HH:MM:SS` strings | 1 minute; 2–16 every 2 minutes; 20–60 every 10 minutes; 90–300 every 30 minutes | Duration choices shown by timer mode. |
| `step` | Positive number | `0.1` | Temperature change applied by each `−`/`+` click in climate mode. |
| `disable` | Object described below | None | Makes only the control non-interactive. |
| `invisibility` | Object described below | None | Hides the whole card when its condition is true. |

`disable` properties:

| Property | Possible values | Default | Description |
| --- | --- | --- | --- |
| `condition` | Boolean or condition object | Required | Determines whether the control is disabled. |
| `showicon` | `true`, `false` | `true` | Shows a small black closed-lock (`mdi:lock`) indicator. |

`invisibility` properties:

| Property | Possible values | Default | Description |
| --- | --- | --- | --- |
| `condition` | Boolean or condition object | Required | Determines whether the card is invisible. |
| `freespace` | `true`, `false` | `true` | Removes the card from layout when true; preserves its space when false. |

A condition is a boolean, an entity-state comparison, or a nested expression
using exactly one of `all`, `any`, or `not`. `state` may be one value or an
array of accepted values.

```yaml
disable:
  condition:
    all:
      - entity: vacuum.robot
        state: docked
      - not:
          entity: input_boolean.cleaning_enabled
          state: "on"
  showicon: true
```

Climate mode displays current and target temperatures. Its `−` and `+` buttons
call `climate.set_temperature`, changing the target by `step` degrees (`0.1` by
default), limited by the entity's
`min_temp` and `max_temp` attributes. The state icon is `mdi:radiator-off` when the
entity is off and `mdi:alert` when it is unavailable or unknown. In `heat` or
`cool` mode it follows `hvac_action`: `mdi:fire` while heating,
`mdi:snowflake` while cooling, and `mdi:pause` while idle. Any unrecognized
state or action falls back to `mdi:alert`.

Select mode reads the choices from an `input_select` or `select` entity's
`options` attribute and displays them in a drop-down menu. When the entity has
a `unit_of_measurement` attribute, the unit is appended to every visible choice,
including the closed selection, while the raw option remains the service value.
Selecting a value calls the entity domain's `select_option` service; preview
mode changes the displayed selection only.

```yaml
type: custom:mo-control-card
mode: select
entity: input_select.house_mode
layout: text-row
text: House mode
icon: mdi:home-switch
```

Timer mode uses a dedicated single-row layout: an optional icon and label,
remaining time, and progress bar occupy the flexible left side; a duration
selector and a normal-size switch occupy the right side. The outer card remains
transparent. `entity` must reference a `timer`, while `switch_entity` must be an
`automation`, `input_boolean`, or `switch`.

```yaml
type: custom:mo-control-card
mode: timer
entity: timer.andrea
switch_entity: input_boolean.andrea_enabled
text: Andrea
icon: mdi:bed
timer_durations:
  - "00:15:00"
  - "00:30:00"
  - "00:45:00"
  - "01:00:00"
```

For an active timer, the countdown is calculated from `finishes_at` and updated
locally once per second. Paused timers use `remaining`; idle timers show their
configured duration. The progress fill represents remaining time divided by
the current total duration. If the entity's current duration is not listed in
`timer_durations`, it is added to the selector automatically. Options remain
ordered by increasing duration, so the selected value keeps its natural
position instead of being moved to the top.

Choosing a duration calls `timer.start` with that duration. An active timer
restarts and continues running; an idle timer is immediately cancelled again,
and a paused timer is paused again, preserving its previous operating state.
The right-hand switch toggles `switch_entity`. Whenever that entity transitions
from `on` to `off`, including changes originating outside the card, an active
timer is reset with `timer.cancel`. While the switch is off, the progress fill
uses the switch's off color. Preview interactions remain local and call no
services.

Icon mode renders only the configured icon, regardless of `layout`. It has no
background, border, shadow, or visible label. `tap_action` is optional; without
one the icon remains visible but is non-interactive.

```yaml
type: custom:mo-control-card
mode: icon
icon: mdi:home
tap_action:
  action: navigate
  navigation_path: /lovelace/home
```

### Theme variables

Common variables:

| Variable | Default | Description |
| --- | --- | --- |
| `--mo-control-vertical-padding` | `2px` | Vertical card padding. |
| `--mo-control-element-gap` | `8px` | Gap between label elements and the control. |
| `--mo-control-text-icon-size` | `25px` | Descriptive icon size. |
| `--mo-control-active-color` | Mode-specific | Active switch thumb, timer progress, or button feedback color. |
| `--mo-control-disabled-opacity` | `0.4` | Disabled control opacity. |
| `--mo-control-disabled-icon-color` | `#000000` | Disabled closed-lock indicator color. |
| `--mo-control-disabled-icon-size` | `18px` | Disabled indicator size. |

Switch variables:

| Variable | Default | Description |
| --- | --- | --- |
| `--mo-switch-width` | `84px` | Fixed switch width. |
| `--mo-switch-height` | `46px` | Fixed switch height. |
| `--mo-switch-border-radius` | `8px` | Track and thumb radius. |
| `--mo-switch-transition-time` | `150ms` | State transition duration. |
| `--mo-switch-bkg-color` | `#65656540` | Track background. |
| `--mo-switch-thumb-off-color` | `#9e9e9e` | Off thumb color. |
| `--mo-switch-thumb-on-color` | `#ffffff` | On thumb fallback when the common active color is unset. |
| `--mo-switch-symbol-off-color` | `#ffffff` | Off symbol color. |
| `--mo-switch-symbol-on-color` | `#000000` | On symbol color. |
| `--mo-switch-symbol-width` | `2px` | On symbol width. |

Push-button variables:

| Variable | Default | Description |
| --- | --- | --- |
| `--mo-pushbutton-width` | `84px` | Fixed button width. |
| `--mo-pushbutton-height` | `46px` | Fixed button height. |
| `--mo-pushbutton-border-radius` | `8px` | Button radius. |
| `--mo-pushbutton-transition-time` | `150ms` | Feedback transition duration. |
| `--mo-pushbutton-bkg-color` | `#ffffff` | Normal background. |
| `--mo-pushbutton-feedback-bkg-color` | `--mo-control-active-color`, then `#FFC107` | Background briefly shown after a press. |
| `--mo-pushbutton-icon-color` | `#000000` | Button icon color. |
| `--mo-pushbutton-icon-size` | `24px` | Button icon size. |

Icon-mode variables:

| Variable | Default | Description |
| --- | --- | --- |
| `--mo-icon-color` | `#9e9e9e` | Icon color. |
| `--mo-icon-size` | `40px` | Icon width and height. |

Climate variables:

| Variable | Default | Description |
| --- | --- | --- |
| `--mo-climate-width` | `280px` | Control width. |
| `--mo-climate-gap` | `18px` | Gap between its three sections. |
| `--mo-climate-state-icon-size` | `24px` | HVAC state icon size. |
| `--mo-climate-state-icon-color` | `var(--state-climate-active-color, var(--primary-color))` | Active HVAC icon color. |
| `--mo-climate-state-icon-idle-color` | `var(--secondary-text-color)` | Off, idle, and unavailable icon color. |
| `--mo-climate-current-size` | `18px` | Current-temperature font size. |
| `--mo-climate-target-size` | `20px` | Target-temperature font size. |
| `--mo-climate-target-color` | `var(--primary-text-color)` | Target-temperature color. |
| `--mo-climate-button-size` | `34px` | Adjustment button width and height. |
| `--mo-climate-button-color` | `var(--primary-text-color)` | Adjustment symbol color. |
| `--mo-climate-button-background` | `rgba(127, 127, 127, 0.16)` | Adjustment button background. |
| `--mo-climate-button-border` | `none` | Adjustment button border. |
| `--mo-climate-button-radius` | `8px` | Adjustment button radius. |
| `--mo-climate-button-font-size` | `22px` | Adjustment symbol size. |

Select-mode variables:

| Variable | Default | Description |
| --- | --- | --- |
| `--mo-select-width` | `84px` | Fixed drop-down width. |
| `--mo-select-height` | `46px` | Fixed drop-down height. |
| `--mo-select-bkg-color` | `#65656540` | Closed control background. |
| `--mo-select-option-bkg-color` | `#656565` | Opaque background of options in the open menu. |
| `--mo-select-border-radius` | `8px` | Drop-down radius. |

Timer-mode variables:

| Variable | Default | Description |
| --- | --- | --- |
| `--mo-timer-control-gap` | `var(--mo-control-element-gap, 8px)` | Gap between status, duration selector, and switch. |
| `--mo-timer-status-gap` | `4px` | Gap between heading and progress bar. |
| `--mo-timer-heading-gap` | `8px` | Gap between timer icon, label, and remaining time. |
| `--mo-timer-icon-size` | `var(--mo-control-text-icon-size, 25px)` | Timer icon size. |
| `--mo-timer-text-color` | `var(--primary-text-color)` | Timer label and icon color. |
| `--mo-timer-font-size` | `var(--ha-font-size-xl)` | Label and remaining-time font size. |
| `--mo-timer-remaining-color` | `var(--secondary-text-color)` | Remaining-time color. |
| `--mo-timer-progress-height` | `8px` | Progress-bar height. |
| `--mo-timer-progress-background` | `#65656540` | Unfilled progress-track background. |
| `--mo-timer-progress-color` | `var(--mo-timer-text-color, var(--primary-text-color))` | Remaining-time progress color. |
| `--mo-timer-progress-off-color` | `var(--mo-switch-thumb-off-color, #9e9e9e)` | Progress color while `switch_entity` is off. |
| `--mo-timer-progress-radius` | `999px` | Progress-track radius. |
| `--mo-timer-progress-transition-time` | `250ms` | Progress-width transition duration. |

The timer duration selector also uses all `--mo-select-*` variables, and its
right-hand switch uses all `--mo-switch-*` variables. This keeps their default
dimensions identical to the standalone modes.

## `mo-grid`

A transparent CSS Grid container for nested cards.

```yaml
type: custom:mo-grid
columns: 2fr 1fr
rows: auto 1fr
padding: 12px
horizontal_alignment: stretch
vertical_alignment: start
areas:
  - header
  - [main, sidebar]
cards:
  - type: markdown
    content: Header
    mo-area: header
  - type: entities
    entities: [light.kitchen]
    mo-area: main
    mo-horizontal_alignment: stretch
    mo-vertical_alignment: center
  - type: custom:mo-picture
    entity: image.floor_plan
    mo-area: sidebar
    mo-fill_container: true
```

### Configuration

| Property | Possible values | Default | Description |
| --- | --- | --- | --- |
| `type` | `custom:mo-grid` | Required | Home Assistant card type. |
| `cards` | Array of card configurations | Required (may be empty) | Child cards in rendering order. |
| `columns` | Valid CSS `grid-template-columns` | Browser grid default | Column tracks, e.g. `1fr 2fr`. |
| `rows` | Valid CSS `grid-template-rows` | Browser grid default | Row tracks, e.g. `auto 1fr`. |
| `padding` | Valid CSS padding value, or non-negative number interpreted as pixels | Theme `--mo-grid-padding` | Optional card padding. When configured, overrides `--mo-grid-padding` for this card only. |
| `areas` | Non-empty array of row strings or cell arrays | None | Named areas. A scalar spans all columns; `.` is empty. Explicit rows must have equal lengths. |
| `horizontal_alignment` | `start`, `center`, `end`, `stretch` | `start` | Horizontal alignment of every child within its grid area. |
| `vertical_alignment` | `start`, `center`, `end`, `stretch` | `start` | Vertical alignment of every child within its grid area. |

`mo-grid` always occupies all the space supplied by its parent. Each object in
`cards` may also contain these placement properties:

| Property | Possible values | Default | Description |
| --- | --- | --- | --- |
| `mo-area` | Name declared in `areas` | Automatic placement | Places the child in a named area; requires `areas`. |
| `mo-horizontal_alignment` | `start`, `center`, `end`, `stretch` | Global `horizontal_alignment` | Overrides horizontal alignment for this child only. |
| `mo-vertical_alignment` | `start`, `center`, `end`, `stretch` | Global `vertical_alignment` | Overrides vertical alignment for this child only. |
| `mo-fill_container` | `true`, `false` | `false` | Anchors this child to all four edges of its complete grid area. When true, it overrides both alignment properties with `stretch`. |

Each child receives an outer wrapper that always fills its complete grid area
and an inner alignment wrapper. The global and per-child alignment settings
position the inner wrapper, so they remain effective even when the child card
sets its own size to `100%`. Alignment never shrinks the outer wrapper. This
also gives percentage-sized children a bounded area when the corresponding grid
tracks are definite.

Filling is an explicit layout decision owned by `mo-grid` and never depends on
the nested card type. Cards that previously filled automatically, such as
`mo-camera` and `mo-picture`, now require `mo-fill_container: true`.

### Theme variables

| Variable | Default | Description |
| --- | --- | --- |
| `--mo-grid-gap` | `0px` | Row and column gap. |
| `--mo-grid-padding` | `0px` | Outer padding; overridden by the card-level `padding` property when configured. |
| `--mo-grid-overflow` | `visible` | Container overflow. |

## `mo-text`

Displays any combination of icon, fixed text, and formatted entity state. At
least one of `icon`, `text`, or `entity` is required.

```yaml
type: custom:mo-text
icon: mdi:thermometer
text: Living room
entity: sensor.living_room_temperature
color: "#FFC107"
size: 20
entity_horizontal_alignment: end
```

Timestamp entities can be displayed relative to a Home Assistant clock entity:

```yaml
type: custom:mo-text
entity: sensor.last_activity
entity_format: relative
reference_time_entity: sensor.home_assistant_system_time
```

Both entity states must be ISO 8601 timestamps containing their time-zone
offset. The reference entity anchors the comparison to Home Assistant's clock;
`ha-relative-time` then localizes the result and refreshes it every second while
the difference is below one minute, otherwise every minute. `mo-text` displays
`-` when a configured entity is missing, `unknown`, or `unavailable`, when its
normally formatted value is empty, or when either relative timestamp is invalid.

A suitable Home Assistant template sensor is:

```yaml
template:
  - sensor:
      - name: Home Assistant system time
        unique_id: home_assistant_system_time
        device_class: timestamp
        state: "{{ now().isoformat() }}"
```

Templates containing `now()` refresh once per minute. The ISO value preserves
seconds and the configured time-zone offset, allowing `mo-text` to establish
the clock offset when each reference update arrives. A display opened between
two updates is fully synchronized when the next update arrives.

### Configuration

| Property | Possible values | Default | Description |
| --- | --- | --- | --- |
| `type` | `custom:mo-text` | Required | Home Assistant card type. |
| `icon` | Material Design icon | None | Optional icon. |
| `text` | String | None | Optional fixed text. |
| `entity` | Home Assistant entity ID | None | Optional entity whose formatted state is shown; missing, `unknown`, `unavailable`, or empty values are displayed as `-`. |
| `entity_format` | `state`, `relative` | `state` | `state` uses Home Assistant's normal state formatter. `relative` displays the entity timestamp relative to `reference_time_entity`. |
| `reference_time_entity` | Home Assistant entity ID | None | Required with `entity_format: relative`; its state must contain the current Home Assistant time as an ISO 8601 timestamp with time-zone offset. Missing, unavailable, or invalid timestamps are displayed as `-`. |
| `color` | CSS color | `var(--primary-text-color)` | Shared text/icon color for this card. |
| `size` | Number (editor: 1–200) or CSS size | `20` | Shared text and icon size; numbers mean pixels. |
| `icon_horizontal_alignment` | `start`, `center`, `end`, `stretch` | `start` | Icon horizontal alignment. |
| `icon_vertical_alignment` | `start`, `center`, `end`, `stretch` | `center` | Icon vertical alignment. |
| `text_horizontal_alignment` | `start`, `center`, `end`, `stretch` | `start` | Fixed-text horizontal alignment. |
| `text_vertical_alignment` | `start`, `center`, `end`, `stretch` | `center` | Fixed-text vertical alignment. |
| `entity_horizontal_alignment` | `start`, `center`, `end`, `stretch` | `end` | Entity-value horizontal alignment. |
| `entity_vertical_alignment` | `start`, `center`, `end`, `stretch` | `center` | Entity-value vertical alignment. |
| `invisibility` | Object (`condition`, optional `freespace`) | None | Same behavior as `mo-control-card`; `freespace` defaults to `true`. |

### Theme variables

| Variable | Default | Description |
| --- | --- | --- |
| `--mo-text-background` | `transparent` | Card background. |
| `--mo-text-border` | `none` | Card border. |
| `--mo-text-border-radius` | `0px` | Card radius. |
| `--mo-text-box-shadow` | `none` | Card shadow. |
| `--mo-text-overflow` | `hidden` | Card overflow. |
| `--mo-text-padding` | `0px` | Inner padding. |
| `--mo-text-gap` | `8px` | Gap between visible elements. |
| `--mo-text-color` | `var(--primary-text-color)` | Foreground; overridden by `color`. |
| `--mo-text-font-family` | `var(--ha-font-family-body)` | Font family. |
| `--mo-text-font-size` | `var(--mo-text-size, 20px)` | Font size; can override configured base size. |
| `--mo-text-icon-color` | `currentColor` | Icon color. |
| `--mo-text-icon-size` | `var(--mo-text-size, 20px)` | Icon-size override; by default the icon follows the configured `size` and remains vertically centered with the text. |
| `--mo-text-icon-horizontal-alignment` | `start` | Icon horizontal alignment; configuration overrides it. |
| `--mo-text-icon-vertical-alignment` | `center` | Icon vertical alignment; configuration overrides it. |
| `--mo-text-text-horizontal-alignment` | `start` | Fixed-text horizontal alignment; configuration overrides it. |
| `--mo-text-text-vertical-alignment` | `center` | Fixed-text vertical alignment; configuration overrides it. |
| `--mo-text-entity-horizontal-alignment` | `end` | Entity horizontal alignment; configuration overrides it. |
| `--mo-text-entity-vertical-alignment` | `center` | Entity vertical alignment; configuration overrides it. |

## `mo-navbar`

Displays a vertical top-left navigation menu driven exclusively by a writable
numeric entity. Selecting a row calls `set_value` on its configured
`input_number`, `number`, or `counter`; it does not dispatch a Lovelace action
or a navigation event. This makes the card suitable for dashboards whose
section visibility is already controlled by the same entity.

Each row requires text, an icon, and a unique numeric value. The row matching
the current entity state uses `--primary-text-color`, moves to the right,
scales up, and draws an indicator below its text.

```yaml
type: custom:mo-navbar
entity: input_number.dashboard_section
aria_label: Dashboard sections
items:
  - text: Overview
    icon: mdi:view-dashboard-outline
    value: 1
  - text: Cameras
    icon: mdi:cctv
    value: 2
  - text: Climate
    icon: mdi:thermostat
    value: 3
```

### Configuration

| Property | Possible values | Default | Description |
| --- | --- | --- | --- |
| `type` | `custom:mo-navbar` | Required | Home Assistant card type. |
| `entity` | `input_number`, `number`, or `counter` entity ID | Required | Writable numeric entity containing the selected item value. |
| `aria_label` | String | `Section navigation` | Accessible label for the navigation region. |
| `items` | Non-empty array of item objects | Required | Ordered navigation rows. |

Each `items` object accepts:

| Property | Possible values | Default | Description |
| --- | --- | --- | --- |
| `text` | Non-empty string | Required | Visible row label. |
| `icon` | Home Assistant icon, including custom icon prefixes | Required | Icon displayed before the label. |
| `value` | Unique finite number | Required | Value written to `entity` and used to determine whether the row is selected. `counter` entities require integer values. |

### Theme variables

| Variable | Default | Description |
| --- | --- | --- |
| `--mo-navbar-background` | `transparent` | Card background. |
| `--mo-navbar-border` | `none` | Card border. |
| `--mo-navbar-border-radius` | `0px` | Card radius. |
| `--mo-navbar-box-shadow` | `none` | Card shadow. |
| `--mo-navbar-overflow` | `visible` | Card overflow. |
| `--mo-navbar-padding` | `0px` | Card inner padding. |
| `--mo-navbar-font-family` | `var(--ha-font-family-body)` | Font family. |
| `--mo-navbar-font-size` | `30px` | Shared text size; the icon follows this size through `1em`. |
| `--mo-navbar-line-height` | `1.2` | Row text line height. |
| `--mo-navbar-color` | `#9e9e9e` | Inactive text and icon color. |
| `--mo-navbar-active-color` | `var(--primary-text-color)` | Selected text and icon color. |
| `--mo-navbar-icon-color` | `currentColor` | Icon color override. |
| `--mo-navbar-row-gap` | `20px` | Vertical gap between rows. |
| `--mo-navbar-item-gap` | `10px` | Gap between each icon and label. |
| `--mo-navbar-item-padding` | `4px 8px` | Row inner padding. |
| `--mo-navbar-item-border-radius` | `6px` | Row hover/focus radius. |
| `--mo-navbar-hover-background` | `rgba(127, 127, 127, 0.10)` | Row hover background. |
| `--mo-navbar-focus-color` | `var(--primary-color)` | Keyboard focus outline color. |
| `--mo-navbar-disabled-opacity` | `0.45` | Row opacity while the entity is unavailable. |
| `--mo-navbar-active-offset` | `20px` | Selected-row horizontal displacement. |
| `--mo-navbar-active-scale` | `1.2` | Selected-row scale. |
| `--mo-navbar-indicator-color` | `#FFC107` | Selected indicator color. |
| `--mo-navbar-indicator-height` | `2px` | Selected indicator height. |
| `--mo-navbar-indicator-inset` | `2px` | Indicator left/right inset relative to the text. |
| `--mo-navbar-indicator-gap` | `4px` | Distance between the text and its selected indicator. |
| `--mo-navbar-indicator-radius` | `999px` | Indicator radius. |
| `--mo-navbar-transition-time` | `180ms` | Selection and hover transition duration. |

## `mo-graph`

Displays the recorded numeric or boolean history of one or more entities on an
interactive time-series graph. The left vertical axis is required; a second
fixed-range axis can be added on the right. A third `hidden` scale is available
to traces without drawing another axis. The card has a transparent background
and a visible grid by default. Visible-axis gutters adapt to the rendered tick
labels and title font size so axis titles remain separated from their values.

The initial history request contains the current interval plus one complete
window before and, when it does not cross the present, one after it. Dragging
the plot updates the viewport continuously and uses that buffer without a
loading transition; approaching its edge starts a background refill. The arrow
buttons move by half a visible window, the magnifier buttons halve or double
its duration, and Reset restores the configured `time_window` ending at the
present. Only while this live view follows the present, the final 10% of the
horizontal time scale extends past the trace end and remains empty, leaving
room for endpoint values before the right axis. Historical views use the full
horizontal scale for recorded traces. Tapping or clicking without dragging
places a vertical cursor and shows every trace's interpolated value at the
intersection. The cursor toolbar button hides it or restores it at the center
of the graph. While active, it keeps the same on-screen position during pan and
updates its timestamp and values as the traces move below it. Cursor values are
distributed with spacing based on their rendered font height; displaced labels
receive a leader line back to the real trace intersection. The cursor timestamp
is always rendered below the horizontal axis, in the same band as its normal
time labels. Reset always hides it. Without a cursor, the latest visible values
are drawn immediately to the right of their endpoints.
While the view follows the present, changes from the configured entities are
appended in memory and the window advances automatically without querying
Recorder again for every state update.

`optimize_data: true` makes data resolution follow the measured plot width. Raw
history is divided into one time bucket per horizontal pixel and retains each
bucket's first, minimum, maximum, and last samples in chronological order,
preserving short peaks and state transitions while bounding memory and SVG-path
size. When a bucket is at least five minutes wide, entities that expose
Recorder statistics use the closest available `5minute`, `hour`, `day`,
`week`, `month`, or `year` resolution. Their mean (or accumulated state) is the
trace, while a translucent min/max envelope preserves the recorded range.
Entities without compatible statistics and failed or empty statistics requests
fall back automatically to normal Recorder history. Zooming in or enlarging
the card reloads finer data when the cached resolution is no longer sufficient.
Boolean entities always retain raw transition history and render as step traces,
so each state remains visible until its next recorded change, even when data
optimization is enabled.
Optimization defaults to `false`; in that mode the card always requests and
draws normal raw history without reduction or a statistics envelope.

```yaml
type: custom:mo-graph
time_window: 72h
optimize_data: true
left_axis:
  name: Temperature
  unit: °C
  min: -10
  max: 40
right_axis:
  name: Humidity
  unit: "%"
  min: 0
  max: 100
hidden_axis:
  min: 0
  max: 1
entities:
  - entity: sensor.living_room_temperature
    name: Living room
    axis: left
    color: "#FFC107"
    line_width: 2
    line_style: solid
  - entity: sensor.living_room_humidity
    name: Humidity
    axis: right
    color: "#03A9F4"
    line_width: 2
    line_style: dashed
  - entity: binary_sensor.heating
    name: Heating
    axis: hidden
    color: "#E91E63"
    fill: true
```

### Configuration

| Property | Possible values | Default | Description |
| --- | --- | --- | --- |
| `type` | `custom:mo-graph` | Required | Home Assistant card type. |
| `time_window` | Duration from `15m` to `365d`, using `m`, `h`, `d`, or `w` | `24h` | Visible duration used initially and by Reset. |
| `optimize_data` | `true`, `false` | `false` | Enables pixel-aware min/max reduction and automatic Recorder statistics for coarse resolutions. When false, always uses unreduced raw history. |
| `left_axis` | Axis object | Required | Required left vertical axis with a fixed range. |
| `right_axis` | Axis object | None | Optional right vertical axis with a fixed range. Required when an entity uses `axis: right`. |
| `hidden_axis` | Range object containing `min` and `max` | `{ min: 0, max: 1 }` | Fixed scale available to traces assigned to `axis: hidden`; its ticks and title are never rendered. |
| `entities` | Non-empty array of entity objects | Required | Numeric or boolean entities rendered as traces, in legend order. Entity IDs must be unique within the card. |

Each axis object accepts:

| Property | Possible values | Default | Description |
| --- | --- | --- | --- |
| `name` | Non-empty string | Required | Vertical title displayed beside the axis. |
| `unit` | String | None | Unit appended to axis ticks, endpoint values, and cursor values. |
| `min` | Finite number | Required | Fixed lower range boundary. |
| `max` | Finite number greater than `min` | Required | Fixed upper range boundary. |

`hidden_axis` accepts the same required `min` and `max` range properties but
does not require `name` or `unit`, because the axis itself is not visible.

Each `entities` object accepts:

| Property | Possible values | Default | Description |
| --- | --- | --- | --- |
| `entity` | Home Assistant entity ID with numeric or boolean history | Required | Entity loaded from Recorder statistics when compatible and useful at the current pixel resolution, otherwise from Recorder history. `true`/`on` becomes `1`, while `false`/`off` becomes `0`. Other non-numeric, `unknown`, and `unavailable` samples are ignored; neighboring valid values remain connected. |
| `name` | String | Friendly name derived from the entity ID | Text displayed in the horizontal legend and beside cursor values. |
| `axis` | `left`, `right`, `hidden` | `left` | Vertical scale used by the trace. `hidden` uses `hidden_axis` without rendering that axis. |
| `color` | CSS color | Rotating built-in palette | Trace, legend sample, endpoint value, and cursor-value color. |
| `line_width` | Positive number | `2` | SVG trace width in pixels. |
| `line_style` | `solid`, `dashed` | `solid` | Continuous or dashed trace. |
| `fill` | `true`, `false` | `false` | Colors the area between the trace and the bottom of the graph. All fills are drawn below all trace lines. |

Historical values are available only while Home Assistant's Recorder retains
raw history or, with optimization enabled, statistics for them, and the current
user can read the requested entities. Long-term statistics may remain available
after raw history has been purged. Navigation inside the prefetched buffer is
local; leaving it or, with optimization enabled, asking for finer pixel
resolution starts another bounded request. An older response is ignored if a
newer navigation request has already started.

### Theme variables

| Variable | Default | Description |
| --- | --- | --- |
| `--mo-graph-background` | `transparent` | Card background. |
| `--mo-graph-border` | `none` | Card border. |
| `--mo-graph-border-radius` | `0px` | Card radius. |
| `--mo-graph-box-shadow` | `none` | Card shadow. |
| `--mo-graph-padding` | `0px` | Card inner padding. |
| `--mo-graph-color` | `#9e9e9e` | Axis, time, status, toolbar, and legend text color. |
| `--mo-graph-font-family` | `var(--ha-font-family-body)` | Font family. |
| `--mo-graph-font-size` | `20px` | Base graph and legend text size. |
| `--mo-graph-height` | `280px` | Natural graph-stage height when the parent does not assign one; it remains shrinkable in a constrained layout. |
| `--mo-graph-topbar-padding` | `4px 6px` | Legend and toolbar outer padding. |
| `--mo-graph-legend-gap` | `8px 18px` | Row and column gaps between legend entries. |
| `--mo-graph-toolbar-gap` | `4px` | Gap between navigation controls. |
| `--mo-graph-control-size` | `42px` | Navigation button width and height. |
| `--mo-graph-control-icon-size` | `25px` | Navigation button icon size. |
| `--mo-graph-control-border-color` | `currentColor` | Navigation button border color. |
| `--mo-graph-control-border-radius` | `6px` | Navigation button radius. |
| `--mo-graph-control-active-background` | `rgba(127, 127, 127, .16)` | Background of the active inspection-cursor button. |
| `--mo-graph-grid-color` | `#9e9e9e` | Horizontal and vertical grid color. |
| `--mo-graph-grid-line-width` | `1px` | Grid line width. |
| `--mo-graph-grid-opacity` | `0.35` | Grid opacity. |
| `--mo-graph-axis-title-font-size` | `30px` | Visible vertical axis-title size. |
| `--mo-graph-cursor-color` | `var(--primary-text-color)` | Inspection cursor and timestamp color. |
| `--mo-graph-cursor-width` | `1px` | Inspection cursor width. |
| `--mo-graph-value-font-size` | `20px` | Endpoint and cursor-value text size. |
| `--mo-graph-fill-opacity` | `0.5` | Opacity of filled trace areas and their legend samples. |
| `--mo-graph-statistics-range-opacity` | `0.18` | Opacity of the min/max envelope around statistics-based traces when `optimize_data` is enabled. |
| `--mo-graph-label-halo-color` | `var(--card-background-color, #fff)` | Outline color that keeps values readable over traces and grid. |
| `--mo-graph-label-halo-width` | `3px` | Value-label outline width. |
| `--mo-graph-status-background` | `rgba(0, 0, 0, .08)` | Loading and error overlay background. |

## `mo-tabs`

Groups nested cards into pages. A tab must define `name`, `icon`, or both.

```yaml
type: custom:mo-tabs
preload: true
aria_label: Room pages
tabs:
  - name: Lights
    icon: mdi:lightbulb-group
    fill_container: true
    cards:
      - type: entities
        entities: [light.kitchen]
```

### Configuration

| Property | Possible values | Default | Description |
| --- | --- | --- | --- |
| `type` | `custom:mo-tabs` | Required | Home Assistant card type. |
| `preload` | `true`, `false` | `true` | Keeps all pages mounted; false creates only the active page. |
| `aria_label` | String | `Tabs` | Accessible tab-list label. |
| `tabs` | Non-empty array of tab objects | Required | Pages shown by the card. |

Each `tabs` object accepts:

| Property | Possible values | Default | Description |
| --- | --- | --- | --- |
| `name` | String | None | Visible label; optional only when `icon` exists. |
| `icon` | Material Design icon | None | Tab icon; optional only when `name` exists. |
| `fill_container` | `true`, `false` | `false` | When true and the tab contains exactly one card, anchors that card to all four page edges so it receives the full available page height. Has no effect with zero or multiple cards. |
| `cards` | Array of card configurations | Required (may be empty) | Cards rendered vertically in the page. |

`fill_container` is an explicit layout decision owned by the tab and does not
depend on the nested card type. Tabs containing multiple cards always retain
normal content-based heights, preventing every card from independently
consuming the complete tab.

### Theme variables

| Variable | Default | Description |
| --- | --- | --- |
| `--mo-tabs-background` | `transparent` | Container background. |
| `--mo-tabs-border` | `none` | Container border. |
| `--mo-tabs-border-radius` | `0px` | Container radius. |
| `--mo-tabs-box-shadow` | `none` | Container shadow. |
| `--mo-tabs-overflow` | `hidden` | Container overflow. |
| `--mo-tabs-padding` | `0px` | Outer padding. |
| `--mo-tabs-color` | `var(--primary-text-color)` | Base foreground. |
| `--mo-tabs-font-family` | `var(--ha-font-family-body)` | Font family. |
| `--mo-tabs-font-size` | `20px` | Tab font size. |
| `--mo-tabs-line-height` | `1.25` | Tab line height. |
| `--mo-tabs-header-padding` | `0px` | Tab-list padding. |
| `--mo-tabs-content-padding` | `0px` | Page-content padding. |
| `--mo-tabs-content-gap` | `0px` | Space below tab list; zero keeps the active tab visually connected to its page. |
| `--mo-tabs-card-gap` | `0px` | Vertical gap between cards. |
| `--mo-tabs-tab-gap` | `2px` | Gap between tabs. |
| `--mo-tabs-label-gap` | `6px` | Gap between tab icon and label. |
| `--mo-tabs-tab-padding` | `10px` | Inner tab padding. |
| `--mo-tabs-tab-color` | `var(--secondary-text-color)` | Inactive foreground. |
| `--mo-tabs-tab-background` | `transparent` | Inactive background. |
| `--mo-tabs-tab-hover-background` | `rgba(127, 127, 127, 0.10)` | Hover background. |
| `--mo-tabs-tab-border` | `none` | Tab border. |
| `--mo-tabs-tab-border-radius` | `8px 8px 0 0` | Tab radius; by default only the top corners are rounded. |
| `--mo-tabs-active-color` | `var(--primary-text-color)` | Active foreground. |
| `--mo-tabs-active-background` | `rgba(127, 127, 127, 0.16)` | Active background. |
| `--mo-tabs-page-background` | `var(--mo-tabs-active-background, rgba(127, 127, 127, 0.16))` | Page background; follows the active tab background by default. |
| `--mo-tabs-page-border-radius` | `8px` | Page corner radius. |
| `--mo-tabs-first-page-top-left-radius` | `0px` | Page top-left radius while the first tab is active. |
| `--mo-tabs-page-overflow` | `hidden` | Page overflow; hidden clips child backgrounds to the page radius. |
| `--mo-tabs-icon-size` | `25px` | Tab icon size. |
| `--mo-tabs-icon-color` | `currentColor` | Tab icon color. |
| `--mo-tabs-indicator-color` | `#FFC107` | Active indicator color. |
| `--mo-tabs-indicator-height` | `2px` | Indicator height. |
| `--mo-tabs-indicator-inset` | `8px` | Indicator left/right inset. |
| `--mo-tabs-indicator-radius` | `999px` | Indicator radius. |
| `--mo-tabs-transition-time` | `180ms` | Hover/selection transition duration. |

## `mo-window`

A visual shell with a responsive header around exactly one nested card.

```yaml
type: custom:mo-window
icon: mdi:home
title: Home
entity_description: Outside
entity: sensor.outside_temperature
horizontal_alignment: start
vertical_alignment: start
fill_container: true
card:
  type: custom:mo-grid
  cards: []
```

### Configuration

| Property | Possible values | Default | Description |
| --- | --- | --- | --- |
| `type` | `custom:mo-window` | Required | Home Assistant card type. |
| `icon` | Material Design icon | None | Header icon. |
| `title` | String | None | Header title. |
| `entity_description` | String | None | Text before the entity value. |
| `entity` | Home Assistant entity ID | None | Entity whose formatted state appears in the header. |
| `horizontal_alignment` | `start`, `center`, `end`, `stretch` | `start` | Nested-card horizontal alignment; ignored when `fill_container` is true. |
| `vertical_alignment` | `start`, `center`, `end`, `stretch` | `start` | Nested-card vertical alignment; ignored when `fill_container` is true. |
| `fill_container` | `true`, `false` | `false` | Anchors the nested card to all four edges of the available content area, independently of its type. |
| `card` | Card configuration object | Required | The single nested card. |

Filling is explicit and type-independent. Configurations that previously relied
on automatic filling for `mo-grid`, `mo-camera`, or `mo-picture` must set
`fill_container: true`.

### Theme variables

| Variable | Default | Description |
| --- | --- | --- |
| `--mo-window-background` | `transparent` | Window background. |
| `--mo-window-border` | `none` | Window border. |
| `--mo-window-border-radius` | `var(--ha-card-border-radius, 12px)` | Window radius. |
| `--mo-window-box-shadow` | `none` | Window shadow. |
| `--mo-window-overflow` | `visible` | Window overflow. |
| `--mo-window-padding` | `0px` | Inner padding. |
| `--mo-window-title-size` | `40px` | Header title size. |
| `--mo-window-icon-size` | `40px` | Header icon size. |
| `--mo-window-entity-description-size` | `20px` | Entity-description size. |
| `--mo-window-entity-value-size` | `20px` | Entity-value size. |
| `--mo-window-header-column-gap` | `16px` | Horizontal gap between header groups. |
| `--mo-window-header-row-gap` | `8px` | Vertical gap when header stacks. |
| `--mo-window-header-element-gap` | `8px` | Gap inside each header group. |
| `--mo-window-header-gap` | `0px` | Space below the header. |

## `mo-picture`

`mo-picture` displays the `entity_picture` supplied by a Home Assistant `image`
entity. The image is centered and enlarged to the maximum size available without
cropping or changing its native aspect ratio. The card has no background,
border, radius, shadow, or padding, so any area not covered by the image remains
transparent. When the entity has no `entity_picture`, the card remains empty and
transparent. Optional text occupies its own content-sized row above the image
and is aligned to the left.

```yaml
type: custom:mo-picture
entity: image.floor_plan
text: Ground floor
size: 20
invisibility:
  condition:
    entity: input_boolean.hide_floor_plan
    state: "on"
  freespace: true
```

### Configuration

| Property | Possible values | Default | Description |
| --- | --- | --- | --- |
| `type` | `custom:mo-picture` | Required | Home Assistant card type. |
| `entity` | `image` entity ID | Required | Image entity whose `entity_picture` is displayed. |
| `text` | String | None | Optional text in a dedicated, top-left-aligned row above the image. |
| `size` | Number (editor: 1–200) or valid CSS size | `20` (`20px`) | Text font size; numbers are interpreted as pixels. |
| `invisibility` | Object described below | None | Hides the whole card when its condition is true. |

`invisibility` properties:

| Property | Possible values | Default | Description |
| --- | --- | --- | --- |
| `condition` | Boolean or condition object | Required | Determines whether the card is invisible. |
| `freespace` | `true`, `false` | `true` | Removes the card from layout when true; preserves its space when false. |

### Theme variables

`mo-picture` exposes no card-specific theme variables. Its surface is always
transparent and borderless, the image always uses centered `contain` fitting,
and text size is configured with `size`.

## `mo-camera`

`mo-camera` displays the live stream of a Home Assistant camera entity without
labels or other content. In both the normal card and fullscreen, the stream uses
the maximum available size while preserving its original aspect ratio. It never
exceeds or crops beyond its container: depending on the two aspect ratios, its
width, height, or both match the container, and any unused space is black.
When `aspect_ratio` is configured, the card itself is reduced to the largest
rectangle with that ratio that fits inside its container. Space outside the card
is transparent, so no letterbox bands are drawn by the card. The configured
ratio should match the camera stream.
The top-right button enters fullscreen mode, and in fullscreen the same button
exits it. Pressing Escape also exits fullscreen. The stream is constrained to
the exact internal dimensions assigned by its parent and cannot enlarge a grid
row or overlap adjacent content.

An enabled watchdog checks every mounted camera, including cameras inside
preloaded but inactive `mo-tabs` pages. It samples actual media-time and decoded
frame progress. If neither advances for 30 seconds, it recreates only the
stalled Home Assistant stream, with increasing delays after repeated failures.
The watchdog pauses only when the complete browser document is hidden, matching
Home Assistant's own page-visibility lifecycle, and resumes with a new grace
period when the document becomes visible again.

```yaml
type: custom:mo-camera
entity: camera.front_door
aspect_ratio: "16 / 9"
watchdog: true
```

### Configuration

| Property | Possible values | Default | Description |
| --- | --- | --- | --- |
| `type` | `custom:mo-camera` | Required | Home Assistant card type. |
| `entity` | `camera` entity ID | Required | Camera whose live stream is displayed. |
| `aspect_ratio` | Positive number, numeric string, `width / height`, or `width:height` | None | Optional stream aspect ratio, for example `1.7778`, `"16 / 9"`, or `"4:3"`. Reduces and centers the card to the largest matching rectangle inside its container; never enlarges it beyond the available size. |
| `watchdog` | `true`, `false` | `true` | Detects a stream whose media time and decoded frames have stopped advancing and recreates only that stream. Mounted cameras are monitored even when an ancestor such as an inactive preloaded tab hides them. |

### Theme variables

| Variable | Default | Description |
| --- | --- | --- |
| `--mo-camera-border` | `none` | Complete CSS border declaration. |
| `--mo-camera-border-radius` | `var(--ha-card-border-radius, 12px)` | Card corner radius. |
| `--mo-camera-box-shadow` | `var(--ha-card-box-shadow, none)` | Card shadow. |
| `--mo-camera-fullscreen-button-offset` | `8px` | Distance of the fullscreen button from the top and right edges. |
| `--mo-camera-fullscreen-button-size` | `40px` | Fullscreen button width and height. |
| `--mo-camera-fullscreen-button-background` | `#00000080` | Fullscreen button background. |
| `--mo-camera-fullscreen-button-border` | `none` | Fullscreen button border. |
| `--mo-camera-fullscreen-button-border-radius` | `50%` | Fullscreen button corner radius. |
| `--mo-camera-fullscreen-icon-color` | `#fff` | Fullscreen icon color. |
| `--mo-camera-fullscreen-icon-size` | `24px` | Fullscreen icon size. |

## Applying theme variables

Set variables in a Home Assistant theme. Variable names include leading `--` in
CSS, but Home Assistant theme YAML conventionally omits it:

```yaml
Morgana Dark:
  mo-window-background: var(--ha-card-background)
  mo-window-padding: 12px
  mo-control-active-color: "#FFC107"
  mo-grid-gap: 8px
```
