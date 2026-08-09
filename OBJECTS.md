# HDFS animation — object definitions

Every visual in the composition maps to one of these objects. Icons are implemented in `src/components/objects/HdfsObjects.tsx`.

## Client

- **What it is:** Application or user machine using the HDFS API.
- **Does:** Creates/opens files, asks the NameNode for metadata, streams block bytes to/from DataNodes.
- **Does not:** Store the cluster namespace or act as permanent storage for HDFS blocks.
- **SVG:** Laptop-style panel with blue accent (`ClientObject`).

## NameNode

- **What it is:** Master / coordinator process for an HDFS namespace.
- **Stores:** Directory tree, file→block list, block→DataNode locations (metadata only).
- **Does not:** Store file byte content.
- **SVG:** Teal “META” server card (`NameNodeObject`). Optional pulse ring = activity / awareness.

## DataNode

- **What it is:** Worker node that stores block data on local disks.
- **Does:** Serves read/write of block bytes; sends heartbeats and block reports to the NameNode.
- **SVG:** Orange disk-stack tower (`DataNodeObject`). Dashed red + X = failed node.

## File

- **What it is:** Logical file the client sees (e.g. `report.csv`).
- **In HDFS:** Transparently split into one or more blocks.
- **SVG:** Document with colored stripes hinting at blocks (`FileObject`).

## Block

- **What it is:** Fixed-size chunk of a file (commonly 128 MB; configurable).
- **Role:** Unit of storage, placement, and replication.
- **SVG:** Rounded colored tile labeled `B1` / `B2` / `B3` (`BlockObject`).
  - Purple = B1, pink = B2, cyan = B3 in this animation.

## Replica

- **What it is:** An identical copy of a block on another DataNode.
- **Default:** Replication factor **3** (three copies of each block).
- **SVG:** Gold “replica” badge (`ReplicaBadge`).

## Heartbeat

- **What it is:** Periodic “I am alive” message from a DataNode to the NameNode.
- **If missing:** NameNode may mark the DataNode dead and treat its blocks as under-replicated.
- **SVG:** Heart with ECG line (`HeartbeatObject`).

## Block Report

- **What it is:** Message listing which blocks a DataNode currently stores.
- **Why:** Lets the NameNode verify and rebuild the block→location map.
- **SVG:** Checklist-style card with mini block chips (`BlockReportObject`).

## Packet (motion dot)

- **What it is:** Visual stand-in for a network request/response or ack traveling a link.
- **SVG:** Colored circle (`PacketDot`) — blue for client traffic, teal for NameNode replies, green for write acks.

## Color legend

| Color | Meaning |
| --- | --- |
| Blue | Client |
| Teal | NameNode / metadata |
| Orange | DataNode |
| Purple / pink / cyan | Blocks B1 / B2 / B3 |
| Gold | Replica |
| Red | Alert / failure / heartbeat icon |
| Green | Success / ack |
