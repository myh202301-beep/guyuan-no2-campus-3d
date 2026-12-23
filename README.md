# Guyuan No.2 High School 3D Campus Explorer (V3.4)

[中文文档](README.zh-CN.md)

A real-time **WebGL2 / Three.js r160** interactive 3D campus reconstruction and walkable explorer featuring first-person movement with spatial-hash collision, four seasons, dynamic day/night cycles, 194,000-particle volumetric rain & snow with roof heightmap occlusion, 57 camera presets, and mobile touch controls — packaged as a zero-backend single HTML bundle plus modular build & automated QA scripts.

![First-Person Plaza View](docs/screenshots/01-plaza-first-person.jpg)

## Visual Showcase

| Spring Campus | Autumn Campus |
| :---: | :---: |
| ![Spring](docs/screenshots/02-season-spring.jpg) | ![Autumn](docs/screenshots/04-season-autumn.jpg) |

| Rainy Flag Plaza | Snowy Night Street |
| :---: | :---: |
| ![Rainy Plaza](docs/screenshots/07-weather-rain-plaza.jpg) | ![Snowy Street](docs/screenshots/08-weather-snow-street.jpg) |

| Aerial Snow Overview | Mobile Touch Controls |
| :---: | :---: |
| ![Aerial Snow](docs/screenshots/09-aerial-snow.jpg) | ![Mobile Touch](docs/screenshots/10-mobile-touch.jpg) |

## Key Features

- **First-Person Exploration & Collision**: Walk (`WASD`), sprint (`Shift`), jump (`Space`), pointer-lock or drag look, 1.65 m eye height, stair climbing, and 6 m grid spatial-hash collision across 285,066 connected walkability cells.
- **57 Camera Presets & Free Orbit Mode**: Toggle between First-Person and Free Observation (`F`), jump to 12 starting landmarks (Flag Plaza, Main Building, Gymnasium, Track Field, South Zhongshan Street, etc.), or use classic camera/orbit tools.
- **Four Seasons & Day/Night Cycle**: Independent Spring / Summer / Autumn / Winter foliage and ground shaders, plus Dawn / Day / Dusk / Night (realistic & cinematic night modes) with optional auto-cycling.
- **Volumetric Weather System**: World-space rain and snow (194,000 particle positions on High; 74,000 on Smooth) with roof heightmap & scene-depth occlusion, wet ground specular response, and snow accumulation.
- **Measured Performance**: Verified on Microsoft Edge (ANGLE D3D11, RTX 5070 Ti Laptop GPU, 1920×1080 viewport, 2208×1242 internal render): **59.99 FPS average**, **16.9 ms P95 frame interval**, **20.0 ms max frame interval** across 1,800 full-redraw frames over 5 weather/season scenarios (see [docs/BENCHMARKS.zh-CN.md](docs/BENCHMARKS.zh-CN.md)).

## Tech Architecture

```text
guyuan-no2-campus-3d/
├── index.html               # Self-contained offline WebGL2 playable build (V3.4)
├── src/                     # Modular gameplay, weather, UI & automated QA sources
│   ├── player.js            # Keyboard/mouse/touch movement, gravity, jumping
│   ├── collision.js         # 6 m spatial-hash collision & stair elevation
│   ├── environment.js       # 4 seasons, day/night presets & auto-cycling
│   ├── precipitation.js     # World-space volumetric rain/snow & roof occlusion
│   ├── surfaces.cjs         # PBR ground/roof wetness & snow accumulation shaders
│   ├── controls.{html,css,js} # Collapsible HUD, landmark picker & mobile joystick
│   ├── build.cjs            # Single-file bundler & integrity verifier
│   └── {qa,touch,paths,bench,cycle,demo}.cjs # Automated Playwright QA & benchmark suite
├── licenses/                # Three.js (MIT), Ma Shan Zheng (SIL OFL), Poly Haven (CC0)
└── docs/
    ├── BENCHMARKS.zh-CN.md  # Full measured performance & boundary report
    └── screenshots/         # Real WebGL2 rendered screenshots
```

## Quick Start

### Play Immediately (No Installation Required)
1. Clone or download this repository.
2. Open [`index.html`](index.html) directly in **Chrome** or **Edge** (or serve locally with `python -m http.server 8080`).
3. Wait for initial WebGL2 shader compilation (typically 5–25 s on first load depending on GPU cache).

### Controls
- `W A S D` — Move | `Shift` — Sprint | `Space` — Jump
- Mouse drag or Pointer Lock — Look around (`Esc` to release)
- `F` — Switch First-Person / Free Orbit | `N` — Next time of day | `R` — Reset to landmark | `H` — Toggle HUD

## Asset Attribution & Privacy

- All 3D PBR textures, HDRI sky, and foliage masks are sourced from [Poly Haven](https://polyhaven.com/) under **CC0 1.0**.
- Three.js r160 is used under the **MIT License** (`licenses/three.LICENSE`).
- Ma Shan Zheng calligraphy glyphs are used under **SIL Open Font License 1.1** (`licenses/brush-license.txt`).
- **Zero private photos or unauthorized third-party reference images** are included in this repository.

## Known Limitations

- Walkable collision covers outdoor campus grounds and the adjacent modeled street; major buildings use exterior shell collision (interiors are not freely walkable, though classroom presets exist in Free Observation mode).
- Weather occlusion uses roof heightmaps and depth approximations; complex roof overhangs may occasionally show minor rain/snow bleed.
- Requires WebGL2 with floating-point render target support; mobile hardware performance and memory limits were tested via desktop touch emulation rather than physical phones.

## License

Original code is licensed under the **MIT License** — see [LICENSE](LICENSE). Embedded third-party assets retain their respective CC0 / MIT / SIL OFL licenses in `licenses/`.
