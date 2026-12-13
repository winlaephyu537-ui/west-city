# WEST CITY

An original open-world crime game project built for the browser with **Phaser 4** and **Vite**.

## Project status

The repository now contains the first playable foundation: a procedural top-down city test area, a controllable placeholder character, a camera that follows the player, and a basic HUD. This is a technical prototype, not a finished game.

The established West City story, characters, gang relationships, mission order, and canon are to be preserved as development continues. Story content will be added deliberately rather than replaced or invented by the starter prototype.

## Requirements

- Node.js 20.19+ or 22.12+
- npm

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Controls

- **WASD** or **Arrow keys** — move
- **Escape** — pause / resume

## Build

```bash
npm run build
npm run preview
```

## Project structure

```text
west-city/
├── index.html
├── package.json
├── src/
│   ├── main.js
│   └── style.css
└── .gitignore
```

## Development notes

- Phaser is installed from npm; no runtime game assets are loaded from third-party CDNs.
- The first city visuals are drawn procedurally in code and can be replaced with original art later.
- Do not add copyrighted characters, maps, music, logos, or other protected game assets without permission.
