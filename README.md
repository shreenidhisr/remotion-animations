# Remotion Animations — HDFS Architecture

Polished Remotion explainer for **HDFS**: **Lucide** standard SVG icons, Outfit / IBM Plex typography, spring motion, and the 5-scene storyboard timeline (2:00).

**No video is committed.** Preview in Remotion Studio and render locally.

## Quick start

```bash
npm install
npm run sounds
npm start
```

## Render

```bash
npx remotion render HDFSHowItWorks out/hdfs-architecture.mp4
```

Composition: **`HDFSHowItWorks`** — 1920×1080, 30 fps, **2:00**.

## Scenes

| Time | Scene | Highlights |
| --- | --- | --- |
| 0:00–0:20 | Architecture Setup | NameNode + DataNodes, animated heartbeats |
| 0:20–0:40 | Data Split | File.csv → Blocks A/B/C |
| 0:40–1:10 | Write Process | Metadata map + Client→DataNode block flight |
| 1:10–1:40 | Fault Tolerance | Replicas, node failure, reroute |
| 1:40–2:00 | Reading | Parallel fetch + reassemble |

### Palette
- **NameNode:** deep blue · **DataNodes:** gray → green when active · **Blocks:** bright orange/yellow

## Layout

```
src/
  HDFSAnimation.tsx
  theme.ts
  scenes/StoryboardScenes.tsx
  components/objects/HdfsObjects.tsx   # Lucide icons (Monitor, Database, HardDrive, Box, …)
  components/SceneChrome.tsx
public/sounds/
```
