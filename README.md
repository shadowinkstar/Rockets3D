# Rockets3D

Rockets3D 是一个面向火箭发射爱好者、航天资料整理者和 3D 外观参考用户的浏览器应用。它用可旋转、可高亮、可比例对比的 3D 火箭模型，把不同厂商和国家的运载火箭放在同一个参考台里查看。

本项目由 `shadowinkstar` 与 `Codex` 协作完成。

## 功能

- 3D 单体检查：旋转查看单枚火箭，点击部件查看说明。
- 比例队列：把多枚火箭按同一比例放在一条基线上比较，并显示短名称与高度。
- 部件高亮：芯级、助推器、整流罩、发动机、着陆腿、逃逸塔等部件可独立高亮。
- 尺寸标注：显示高度、直径、LEO 载荷和串联级数。
- 涂装切换：在涂装视图与结构视图之间切换。
- 分解视图：把主要组件沿轴向或径向拉开，便于理解构型。
- 资料来源：每枚火箭保留公开资料链接，用于后续校对和扩展。

## 当前模型库

- SpaceX Starship / Super Heavy
- SpaceX Falcon 9
- Rocket Lab Electron
- Blue Origin New Glenn
- ArianeGroup / ESA Ariane 64
- NASA SLS Block 1
- ULA Vulcan Centaur VC6
- CASC / CALT Long March 5
- CASC / CALT Long March 5B
- CASC / CALT Long March 7
- CASC / CALT Long March 2F
- LandSpace Zhuque-2

这些模型不是工程 CAD，也不是官方三维资产。当前版本采用前端程序化建模：用公开参数约束高度、直径、级数和主要构件位置，再结合公开照片和说明资料整理外观特征。

## 技术栈

- React
- TypeScript
- Vite
- Three.js
- React Three Fiber
- Drei
- Framer Motion
- Lucide React

## 本地运行

```bash
npm install
npm run dev
```

开发服务器默认地址：

```text
http://127.0.0.1:5173
```

## 构建与预览

```bash
npm run build
npm run preview
```

生产构建会输出到 `.rocket-build/` 下的时间戳目录，并把最新构建路径写入 `.rocket-build/latest.txt`。这样可以减少 Windows 下旧构建文件被预览进程占用导致的覆盖问题。

预览地址：

```text
http://127.0.0.1:4173
```

## 项目结构

```text
src/data/rockets.ts              火箭参数、部件说明、资料来源
src/components/RocketModel.tsx   程序化 3D 火箭几何
src/components/RocketScene.tsx   Three.js 场景、相机、尺寸标注、比例队列
src/App.tsx                      应用状态、模型库、右侧检查面板
src/App.css                      页面布局与视觉样式
public/manifest.webmanifest      PWA 元数据
public/sw.js                     清理旧缓存的 service worker
scripts/build.mjs                时间戳构建脚本
scripts/preview.mjs              最新构建预览脚本
```

## 模型扩展方式

1. 在 `src/data/rockets.ts` 增加火箭条目、参数和部件说明。
2. 在 `src/components/RocketModel.tsx` 增加对应的程序化几何组件。
3. 将 `visualProfile` 绑定到新增组件。
4. 跑 `npm run lint` 和 `npm run build` 检查类型、构建和运行产物。

后续如果引入 GLB/glTF、贴图或扫描重建模型，可以把程序化模型作为快速预览和比例参考，把外部模型作为高精度展示层。

## 质量检查

当前版本发布前已执行：

```bash
npm run lint
npm run build
```

并使用 Chrome/Playwright 检查了生产预览页面、控制台错误、比例队列标签、SLS 顶部构型、Falcon 9 与 New Glenn 着陆腿等关键视图。
