# Remotion Animations

Educational Remotion explainers. Preview in Remotion Studio and render locally — **no video is committed**.

## Quick start

```bash
npm install
npm run sounds
npm start
```

## Compositions

| Id | Topic | Duration |
| --- | --- | --- |
| `HDFSHowItWorks` | HDFS architecture | 2:00 |
| `CycleDetection` | Graph cycle detection (DFS 3-color) | 2:00 |

### Cycle detection

```bash
npx remotion render CycleDetection out/cycle-detection.mp4
```

| Time | Scene | What you learn |
| --- | --- | --- |
| 0:00–0:20 | Intuition | Cycle vs tree — closed walk vs no loop |
| 0:20–0:45 | Three colors | WHITE / GRAY / BLACK; gray = on the path |
| 0:45–1:20 | Code walkthrough | Python DFS with line-by-line intuition |
| 1:20–2:00 | Animation | Live walk A→B→C catches back edge C→A |

**Rule of thumb:** edge to a **gray** node = back edge = **cycle**.

### HDFS

```bash
npx remotion render HDFSHowItWorks out/hdfs-architecture.mp4
```

| Time | Scene | Highlights |
| --- | --- | --- |
| 0:00–0:20 | Architecture Setup | NameNode + DataNodes, heartbeats |
| 0:20–0:40 | Data Split | File.csv → Blocks A/B/C |
| 0:40–1:10 | Write Process | Metadata map + block flight |
| 1:10–1:40 | Fault Tolerance | Replicas, failure, reroute |
| 1:40–2:00 | Reading | Parallel fetch + reassemble |

## Layout

```
src/
  HDFSAnimation.tsx
  CycleDetectionAnimation.tsx
  theme.ts
  cycleTheme.ts
  scenes/StoryboardScenes.tsx
  scenes/CycleDetectionScenes.tsx
  components/objects/HdfsObjects.tsx
  components/objects/GraphObjects.tsx
  components/SceneChrome.tsx
public/sounds/
```
