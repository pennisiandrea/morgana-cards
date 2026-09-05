# Morgana Cards

Morgana Cards is a personal Home Assistant custom-card library built with Lit.

## Development principles

- Prefer simple and maintainable code.
- Avoid dependencies on Home Assistant private `hui-*` internals.
- Using stable `ha-*` components is acceptable.
- Do not use card-mod internally.
- Home Assistant controls external grid sizing.
- Morgana controls the internal layout of each card.
- Avoid fixed min-height/min-width values that may cause overflow.
- Prefer CSS variables for user-customizable visual properties.
- Bundle Lit with the library.
- No internet dependencies

## Build

After every meaningful code change, always build and deploy by running:

npm run build:deploy

Do not run only `npm run build` as the final verification step.

The generated bundle is:

dist/morgana-cards.js

## Documentation

Keep `README.md` aligned with every card implementation. For each card it must
list all user-editable properties, accepted values, defaults, descriptions, and
all supported theme variables.

## Architecture

`mo-control-card` is a generic interactive control.

Common card responsibilities:
- Home Assistant integration
- layout
- text
- text icon
- grid sizing

Control-specific behavior belongs under:

src/cards/mo-control/modes/

Currently supported modes:

- switch
- pushbutton

Do not put switch-specific or pushbutton-specific logic into the common card unless necessary.

Read `docs/ARCHITECTURE.md` before making structural changes.
