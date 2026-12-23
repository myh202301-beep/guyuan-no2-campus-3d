# 固原市第二中学 · 实时三维校园漫游器（V3.4）

[English README](README.md)

基于 **WebGL2 与 Three.js r160** 构建的实时三维校园复刻与第一人称漫游项目。支持第一人称步行/奔跑/跳跃与空间网格碰撞检测、四季植被与地表切换、昼夜光照循环、194,000 粒子世界空间雨雪与屋顶遮挡、57 个预设观察机位以及移动端触控摇杆。完整可玩版本打包为离线单文件 `index.html`，同时提供模块化源码与自动化测试脚本。

![升旗广场第一人称视角](docs/screenshots/01-plaza-first-person.jpg)

## 实机渲染效果

| 春季校园 | 秋季校园 |
| :---: | :---: |
| ![春季](docs/screenshots/02-season-spring.jpg) | ![秋季](docs/screenshots/04-season-autumn.jpg) |

| 雨天升旗广场 | 雪夜中山南街 |
| :---: | :---: |
| ![雨天广场](docs/screenshots/07-weather-rain-plaza.jpg) | ![雪夜街景](docs/screenshots/08-weather-snow-street.jpg) |

| 雪景校园鸟瞰 | 移动端触控模式 |
| :---: | :---: |
| ![雪景鸟瞰](docs/screenshots/09-aerial-snow.jpg) | ![触控界面](docs/screenshots/10-mobile-touch.jpg) |

## 核心特性

- **第一人称漫游与碰撞**：`WASD` 行走、`Shift` 奔跑、`Space` 跳跃、鼠标锁定或拖拽转向（1.65 m 视高），自动上台阶，基于 6 米空间网格碰撞与 285,066 个连通采样格可达性校验。
- **57 个机位与自由观察**：按 `F` 切换第一人称与自由观察，支持 12 个校园/街区出发点快速切换及经典环绕视角工具。
- **四季与昼夜系统**：春/夏/秋/冬植被与地表着色预设，清晨/白天/黄昏/夜晚（真实夜色与电影夜色）独立光照与可选自动轮换。
- **体积雨雪天气**：高画质 194,000 粒子 / 流畅档 74,000 粒子，结合屋顶高度图与深度近似遮挡、雨天湿地反射与冬季积雪效果。
- **实测性能**：在 Microsoft Edge（ANGLE D3D11，RTX 5070 Ti Laptop GPU，1920×1080 视口，2208×1242 内部渲染）五组四季雨雪连续行走实测中，总计 1,800 帧完整重绘平均 **59.99 FPS**，P95 帧间隔 **16.9 ms**，最大 **20.0 ms**（详见 [docs/BENCHMARKS.zh-CN.md](docs/BENCHMARKS.zh-CN.md)）。

## 运行方式

直接用 **Chrome** 或 **Edge** 打开仓库根目录的 [`index.html`](index.html)（或运行 `python -m http.server 8080` 后访问）即可离线游玩。首次加载编译 WebGL2 着色器通常需等待 5–25 秒。

## 素材许可与隐私声明

- 全部 PBR 纹理、HDRI 天空与植物遮罩均来自 [Poly Haven](https://polyhaven.com/)（**CC0 1.0**）。
- Three.js r160 遵循 **MIT License**；马善政毛笔楷书字形遵循 **SIL OFL 1.1**（见 `licenses/`）。
- 本公开仓库**不包含任何私人照片或第三方实拍参考图**。

## 已知局限

- 步行区域覆盖校园户外与沿街路段，主要建筑采用外壳碰撞，不支持穿门自由进入各层室内。
- 屋顶降水遮挡采用高度图与深度近似，复杂挑檐边缘可能存在轻微漏雨/过度遮挡。
- 需要浏览器支持 WebGL2 与浮点渲染目标；触屏模式目前基于桌面端触控模拟测试，尚未在多型号真机上做长时续航与内存压测。

## 许可证

原创代码采用 **MIT License**（详见 [LICENSE](LICENSE)）；内嵌第三方开源资产保留其原始许可（见 `licenses/`）。
