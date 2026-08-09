# Remotion Animations — HDFS Architecture

Educational Remotion composition that animates **HDFS (Hadoop Distributed File System)** as a **handwritten whiteboard** story: sketchy pen-stroke boxes, letter-by-letter titles (Caveat / Architects Daughter / Kalam), deep-blue NameNode, gray→green DataNodes, and bright orange data blocks.

**No video is committed in this repo.** Preview in Remotion Studio and render locally when ready.

## Quick start

```bash
npm install
npm run sounds   # regenerates public/sounds/*.wav
npm start        # opens Remotion Studio
```

## Render locally

```bash
npx remotion render HDFSHowItWorks out/hdfs-architecture.mp4
```

Composition: **`HDFSHowItWorks`** — 1920×1080, 30 fps, **2:00** (3600 frames).

## Storyboard scenes

| Time | Scene | What it shows |
| --- | --- | --- |
| 0:00–0:20 | Architecture Setup | NameNode + 3 DataNodes, dashed heartbeat lines with pulsing dots |
| 0:20–0:40 | Data Split | `File.csv` (300MB) slices into Blocks A/B/C |
| 0:40–1:10 | Write Process | Client asks NameNode for map; orange blocks go **Client → DataNodes only** |
| 1:10–1:40 | Fault Tolerance | Replicas slide across nodes; DN1 fails; NameNode reroutes to backup |
| 1:40–2:00 | Reading | Client pings for routing map; blocks merge back into File.csv |

### Color palette

- **NameNode:** deep blue (authority / index)
- **DataNodes:** neutral gray → green when active
- **Data blocks:** bright orange / yellow (eye follows the data)
- **Hard rule:** orange data never touches or passes through the NameNode

## Project layout

```
src/
  HDFSAnimation.tsx              # main timeline
  theme.ts                       # marker palette + scene frame ranges
  scenes/StoryboardScenes.tsx    # five handwritten scenes
  components/HandSketch.tsx      # wobbly boxes, draw-on strokes, hand text
  components/                    # chrome, sounds, SVG objects
public/sounds/                   # WAV cues
```
