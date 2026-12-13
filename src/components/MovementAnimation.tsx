import React, { useEffect, useMemo, useState } from 'react';
import { Pause, Play, Video, Activity, Gauge } from 'lucide-react';
import type {
  CoachVideoOverride,
  MovementMedia,
  RigDefinition,
  RigPoint,
  RigPose,
} from '../types/training';
import { EXTRA_RIG_LIBRARY } from './movementRigsExtra';
import { resolveMovementVideoSource } from '../config/media';

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function lerpPoint(a: RigPoint, b: RigPoint, t: number): RigPoint {
  return { x: lerp(a.x, b.x, t), y: lerp(a.y, b.y, t) };
}

function easeInOut(t: number): number {
  return 0.5 - Math.cos(t * Math.PI) / 2;
}

function interpolatePose(a: RigPose, b: RigPose, rawT: number): RigPose {
  const t = easeInOut(rawT);
  return {
    head: lerpPoint(a.head, b.head, t),
    shoulder: lerpPoint(a.shoulder, b.shoulder, t),
    elbow: lerpPoint(a.elbow, b.elbow, t),
    hand: lerpPoint(a.hand, b.hand, t),
    hip: lerpPoint(a.hip, b.hip, t),
    knee: lerpPoint(a.knee, b.knee, t),
    foot: lerpPoint(a.foot, b.foot, t),
    backKnee: a.backKnee && b.backKnee ? lerpPoint(a.backKnee, b.backKnee, t) : undefined,
    backFoot: a.backFoot && b.backFoot ? lerpPoint(a.backFoot, b.backFoot, t) : undefined,
    equip: a.equip && b.equip ? lerpPoint(a.equip, b.equip, t) : undefined,
    ball: a.ball && b.ball ? lerpPoint(a.ball, b.ball, t) : undefined,
  };
}

// 200x180 sahne koordinatları — Zemin çizgisi y = 156
const RIG_LIBRARY: Record<string, RigDefinition> = {
  squat_barbell: {
    equipKind: 'barbell',
    cycleMs: 2600,
    poses: [
      {
        head: { x: 100, y: 42 },
        shoulder: { x: 96, y: 60 },
        elbow: { x: 86, y: 78 },
        hand: { x: 92, y: 60 },
        hip: { x: 96, y: 102 },
        knee: { x: 100, y: 129 },
        foot: { x: 100, y: 155 },
        equip: { x: 90, y: 58 },
      },
      {
        head: { x: 102, y: 80 },
        shoulder: { x: 92, y: 94 },
        elbow: { x: 82, y: 112 },
        hand: { x: 88, y: 94 },
        hip: { x: 74, y: 132 },
        knee: { x: 112, y: 124 },
        foot: { x: 100, y: 155 },
        equip: { x: 88, y: 92 },
      },
      {
        head: { x: 100, y: 42 },
        shoulder: { x: 96, y: 60 },
        elbow: { x: 86, y: 78 },
        hand: { x: 92, y: 60 },
        hip: { x: 96, y: 102 },
        knee: { x: 100, y: 129 },
        foot: { x: 100, y: 155 },
        equip: { x: 90, y: 58 },
      },
    ],
  },
  squat_front: {
    equipKind: 'barbell',
    cycleMs: 2600,
    poses: [
      {
        head: { x: 98, y: 42 },
        shoulder: { x: 96, y: 60 },
        elbow: { x: 124, y: 64 },
        hand: { x: 105, y: 60 },
        hip: { x: 96, y: 102 },
        knee: { x: 100, y: 129 },
        foot: { x: 100, y: 155 },
        equip: { x: 106, y: 59 },
      },
      {
        head: { x: 98, y: 78 },
        shoulder: { x: 95, y: 94 },
        elbow: { x: 124, y: 96 },
        hand: { x: 104, y: 94 },
        hip: { x: 78, y: 132 },
        knee: { x: 114, y: 124 },
        foot: { x: 100, y: 155 },
        equip: { x: 105, y: 93 },
      },
      {
        head: { x: 98, y: 42 },
        shoulder: { x: 96, y: 60 },
        elbow: { x: 124, y: 64 },
        hand: { x: 105, y: 60 },
        hip: { x: 96, y: 102 },
        knee: { x: 100, y: 129 },
        foot: { x: 100, y: 155 },
        equip: { x: 106, y: 59 },
      },
    ],
  },
  deadlift: {
    equipKind: 'barbell',
    cycleMs: 2600,
    poses: [
      {
        head: { x: 124, y: 84 },
        shoulder: { x: 112, y: 96 },
        elbow: { x: 112, y: 118 },
        hand: { x: 112, y: 138 },
        hip: { x: 74, y: 114 },
        knee: { x: 106, y: 126 },
        foot: { x: 100, y: 155 },
        equip: { x: 112, y: 139 },
      },
      {
        head: { x: 106, y: 52 },
        shoulder: { x: 102, y: 68 },
        elbow: { x: 104, y: 92 },
        hand: { x: 104, y: 112 },
        hip: { x: 94, y: 104 },
        knee: { x: 102, y: 129 },
        foot: { x: 100, y: 155 },
        equip: { x: 106, y: 112 },
      },
      {
        head: { x: 98, y: 40 },
        shoulder: { x: 96, y: 58 },
        elbow: { x: 98, y: 82 },
        hand: { x: 100, y: 104 },
        hip: { x: 98, y: 100 },
        knee: { x: 100, y: 128 },
        foot: { x: 100, y: 155 },
        equip: { x: 104, y: 104 },
      },
    ],
  },
  thruster: {
    equipKind: 'barbell',
    cycleMs: 2600,
    poses: [
      {
        head: { x: 98, y: 80 },
        shoulder: { x: 94, y: 94 },
        elbow: { x: 122, y: 96 },
        hand: { x: 104, y: 94 },
        hip: { x: 76, y: 132 },
        knee: { x: 114, y: 124 },
        foot: { x: 100, y: 155 },
        equip: { x: 105, y: 93 },
      },
      {
        head: { x: 98, y: 48 },
        shoulder: { x: 96, y: 64 },
        elbow: { x: 114, y: 66 },
        hand: { x: 104, y: 58 },
        hip: { x: 98, y: 104 },
        knee: { x: 100, y: 130 },
        foot: { x: 100, y: 155 },
        equip: { x: 104, y: 56 },
      },
      {
        head: { x: 98, y: 44 },
        shoulder: { x: 96, y: 60 },
        elbow: { x: 98, y: 38 },
        hand: { x: 98, y: 18 },
        hip: { x: 98, y: 102 },
        knee: { x: 100, y: 129 },
        foot: { x: 100, y: 155 },
        equip: { x: 98, y: 17 },
      },
    ],
  },
  clean_jerk: {
    equipKind: 'barbell',
    cycleMs: 3000,
    poses: [
      {
        head: { x: 122, y: 84 },
        shoulder: { x: 110, y: 96 },
        elbow: { x: 110, y: 118 },
        hand: { x: 110, y: 138 },
        hip: { x: 76, y: 114 },
        knee: { x: 106, y: 126 },
        foot: { x: 100, y: 155 },
        equip: { x: 110, y: 139 },
      },
      {
        head: { x: 98, y: 58 },
        shoulder: { x: 96, y: 74 },
        elbow: { x: 122, y: 76 },
        hand: { x: 104, y: 74 },
        hip: { x: 86, y: 114 },
        knee: { x: 108, y: 130 },
        foot: { x: 100, y: 155 },
        equip: { x: 105, y: 73 },
      },
      {
        head: { x: 98, y: 44 },
        shoulder: { x: 96, y: 60 },
        elbow: { x: 98, y: 38 },
        hand: { x: 98, y: 18 },
        hip: { x: 98, y: 102 },
        knee: { x: 108, y: 128 },
        foot: { x: 118, y: 155 },
        backKnee: { x: 84, y: 134 },
        backFoot: { x: 74, y: 155 },
        equip: { x: 98, y: 17 },
      },
    ],
  },
  snatch: {
    equipKind: 'barbell',
    cycleMs: 2800,
    poses: [
      {
        head: { x: 124, y: 86 },
        shoulder: { x: 112, y: 98 },
        elbow: { x: 112, y: 120 },
        hand: { x: 112, y: 139 },
        hip: { x: 74, y: 116 },
        knee: { x: 106, y: 126 },
        foot: { x: 100, y: 155 },
        equip: { x: 112, y: 140 },
      },
      {
        head: { x: 100, y: 54 },
        shoulder: { x: 98, y: 70 },
        elbow: { x: 98, y: 46 },
        hand: { x: 98, y: 26 },
        hip: { x: 84, y: 112 },
        knee: { x: 110, y: 128 },
        foot: { x: 100, y: 155 },
        equip: { x: 98, y: 24 },
      },
      {
        head: { x: 98, y: 42 },
        shoulder: { x: 96, y: 58 },
        elbow: { x: 97, y: 36 },
        hand: { x: 98, y: 16 },
        hip: { x: 98, y: 100 },
        knee: { x: 100, y: 128 },
        foot: { x: 100, y: 155 },
        equip: { x: 98, y: 16 },
      },
    ],
  },
  push_press: {
    equipKind: 'barbell',
    cycleMs: 2400,
    poses: [
      {
        head: { x: 98, y: 42 },
        shoulder: { x: 96, y: 60 },
        elbow: { x: 116, y: 70 },
        hand: { x: 104, y: 60 },
        hip: { x: 98, y: 102 },
        knee: { x: 100, y: 129 },
        foot: { x: 100, y: 155 },
        equip: { x: 105, y: 59 },
      },
      {
        head: { x: 98, y: 56 },
        shoulder: { x: 96, y: 74 },
        elbow: { x: 116, y: 84 },
        hand: { x: 104, y: 74 },
        hip: { x: 94, y: 114 },
        knee: { x: 110, y: 132 },
        foot: { x: 100, y: 155 },
        equip: { x: 105, y: 73 },
      },
      {
        head: { x: 98, y: 42 },
        shoulder: { x: 96, y: 60 },
        elbow: { x: 98, y: 38 },
        hand: { x: 98, y: 18 },
        hip: { x: 98, y: 102 },
        knee: { x: 100, y: 129 },
        foot: { x: 100, y: 155 },
        equip: { x: 98, y: 17 },
      },
    ],
  },
  kb_swing: {
    equipKind: 'kettlebell',
    cycleMs: 2100,
    poses: [
      {
        head: { x: 124, y: 78 },
        shoulder: { x: 112, y: 90 },
        elbow: { x: 98, y: 108 },
        hand: { x: 88, y: 124 },
        hip: { x: 74, y: 108 },
        knee: { x: 100, y: 129 },
        foot: { x: 100, y: 155 },
        equip: { x: 84, y: 132 },
      },
      {
        head: { x: 102, y: 44 },
        shoulder: { x: 98, y: 62 },
        elbow: { x: 122, y: 64 },
        hand: { x: 146, y: 62 },
        hip: { x: 98, y: 102 },
        knee: { x: 100, y: 129 },
        foot: { x: 100, y: 155 },
        equip: { x: 155, y: 62 },
      },
      {
        head: { x: 100, y: 44 },
        shoulder: { x: 98, y: 62 },
        elbow: { x: 110, y: 42 },
        hand: { x: 118, y: 24 },
        hip: { x: 98, y: 102 },
        knee: { x: 100, y: 129 },
        foot: { x: 100, y: 155 },
        equip: { x: 122, y: 16 },
      },
    ],
  },
  wall_ball: {
    equipKind: 'wall_ball',
    cycleMs: 2500,
    poses: [
      {
        head: { x: 86, y: 78 },
        shoulder: { x: 82, y: 94 },
        elbow: { x: 94, y: 108 },
        hand: { x: 104, y: 94 },
        hip: { x: 64, y: 132 },
        knee: { x: 98, y: 124 },
        foot: { x: 88, y: 155 },
        ball: { x: 110, y: 92 },
      },
      {
        head: { x: 88, y: 44 },
        shoulder: { x: 86, y: 60 },
        elbow: { x: 102, y: 46 },
        hand: { x: 118, y: 34 },
        hip: { x: 88, y: 102 },
        knee: { x: 88, y: 129 },
        foot: { x: 88, y: 155 },
        ball: { x: 152, y: 26 },
      },
      {
        head: { x: 88, y: 46 },
        shoulder: { x: 86, y: 62 },
        elbow: { x: 98, y: 74 },
        hand: { x: 106, y: 62 },
        hip: { x: 88, y: 104 },
        knee: { x: 90, y: 130 },
        foot: { x: 88, y: 155 },
        ball: { x: 114, y: 58 },
      },
    ],
  },
  db_snatch: {
    equipKind: 'dumbbell',
    cycleMs: 2400,
    poses: [
      {
        head: { x: 122, y: 84 },
        shoulder: { x: 110, y: 96 },
        elbow: { x: 108, y: 120 },
        hand: { x: 106, y: 142 },
        hip: { x: 76, y: 114 },
        knee: { x: 106, y: 126 },
        foot: { x: 100, y: 155 },
        equip: { x: 106, y: 146 },
      },
      {
        head: { x: 102, y: 48 },
        shoulder: { x: 98, y: 64 },
        elbow: { x: 116, y: 54 },
        hand: { x: 106, y: 68 },
        hip: { x: 98, y: 102 },
        knee: { x: 100, y: 129 },
        foot: { x: 100, y: 155 },
        equip: { x: 108, y: 68 },
      },
      {
        head: { x: 98, y: 42 },
        shoulder: { x: 96, y: 60 },
        elbow: { x: 98, y: 38 },
        hand: { x: 98, y: 18 },
        hip: { x: 98, y: 102 },
        knee: { x: 100, y: 129 },
        foot: { x: 100, y: 155 },
        equip: { x: 98, y: 16 },
      },
    ],
  },
  air_squat: {
    equipKind: 'none',
    cycleMs: 2300,
    poses: [
      {
        head: { x: 100, y: 42 },
        shoulder: { x: 98, y: 60 },
        elbow: { x: 98, y: 82 },
        hand: { x: 102, y: 102 },
        hip: { x: 98, y: 102 },
        knee: { x: 100, y: 129 },
        foot: { x: 100, y: 155 },
      },
      {
        head: { x: 100, y: 80 },
        shoulder: { x: 92, y: 94 },
        elbow: { x: 116, y: 92 },
        hand: { x: 138, y: 88 },
        hip: { x: 72, y: 132 },
        knee: { x: 112, y: 124 },
        foot: { x: 100, y: 155 },
      },
      {
        head: { x: 100, y: 42 },
        shoulder: { x: 98, y: 60 },
        elbow: { x: 98, y: 82 },
        hand: { x: 102, y: 102 },
        hip: { x: 98, y: 102 },
        knee: { x: 100, y: 129 },
        foot: { x: 100, y: 155 },
      },
    ],
  },
  push_up: {
    equipKind: 'none',
    cycleMs: 2300,
    poses: [
      {
        head: { x: 156, y: 100 },
        shoulder: { x: 140, y: 110 },
        elbow: { x: 140, y: 132 },
        hand: { x: 140, y: 154 },
        hip: { x: 96, y: 124 },
        knee: { x: 64, y: 138 },
        foot: { x: 34, y: 154 },
      },
      {
        head: { x: 158, y: 132 },
        shoulder: { x: 140, y: 142 },
        elbow: { x: 122, y: 132 },
        hand: { x: 140, y: 154 },
        hip: { x: 96, y: 146 },
        knee: { x: 64, y: 150 },
        foot: { x: 34, y: 154 },
      },
      {
        head: { x: 156, y: 100 },
        shoulder: { x: 140, y: 110 },
        elbow: { x: 140, y: 132 },
        hand: { x: 140, y: 154 },
        hip: { x: 96, y: 124 },
        knee: { x: 64, y: 138 },
        foot: { x: 34, y: 154 },
      },
    ],
  },
  pull_up: {
    equipKind: 'pullup_bar',
    cycleMs: 2400,
    poses: [
      {
        head: { x: 100, y: 54 },
        shoulder: { x: 100, y: 70 },
        elbow: { x: 100, y: 46 },
        hand: { x: 100, y: 24 },
        hip: { x: 100, y: 106 },
        knee: { x: 102, y: 130 },
        foot: { x: 96, y: 150 },
      },
      {
        head: { x: 102, y: 18 },
        shoulder: { x: 100, y: 36 },
        elbow: { x: 114, y: 52 },
        hand: { x: 100, y: 24 },
        hip: { x: 100, y: 74 },
        knee: { x: 102, y: 100 },
        foot: { x: 98, y: 124 },
      },
      {
        head: { x: 100, y: 54 },
        shoulder: { x: 100, y: 70 },
        elbow: { x: 100, y: 46 },
        hand: { x: 100, y: 24 },
        hip: { x: 100, y: 106 },
        knee: { x: 102, y: 130 },
        foot: { x: 96, y: 150 },
      },
    ],
  },
  burpee: {
    equipKind: 'none',
    cycleMs: 2800,
    poses: [
      {
        head: { x: 154, y: 138 },
        shoulder: { x: 136, y: 146 },
        elbow: { x: 124, y: 136 },
        hand: { x: 138, y: 154 },
        hip: { x: 94, y: 148 },
        knee: { x: 64, y: 151 },
        foot: { x: 36, y: 154 },
      },
      {
        head: { x: 114, y: 92 },
        shoulder: { x: 102, y: 104 },
        elbow: { x: 112, y: 128 },
        hand: { x: 118, y: 154 },
        hip: { x: 78, y: 128 },
        knee: { x: 108, y: 126 },
        foot: { x: 96, y: 154 },
      },
      {
        head: { x: 100, y: 30 },
        shoulder: { x: 100, y: 46 },
        elbow: { x: 100, y: 26 },
        hand: { x: 100, y: 10 },
        hip: { x: 100, y: 86 },
        knee: { x: 100, y: 112 },
        foot: { x: 100, y: 136 },
      },
    ],
  },
  box_jump: {
    equipKind: 'box',
    cycleMs: 2600,
    poses: [
      {
        head: { x: 74, y: 70 },
        shoulder: { x: 64, y: 84 },
        elbow: { x: 46, y: 96 },
        hand: { x: 34, y: 108 },
        hip: { x: 52, y: 114 },
        knee: { x: 74, y: 130 },
        foot: { x: 62, y: 155 },
      },
      {
        head: { x: 124, y: 50 },
        shoulder: { x: 116, y: 64 },
        elbow: { x: 132, y: 68 },
        hand: { x: 146, y: 62 },
        hip: { x: 104, y: 94 },
        knee: { x: 130, y: 96 },
        foot: { x: 122, y: 114 },
      },
      {
        head: { x: 128, y: 20 },
        shoulder: { x: 128, y: 36 },
        elbow: { x: 128, y: 56 },
        hand: { x: 128, y: 74 },
        hip: { x: 128, y: 72 },
        knee: { x: 128, y: 94 },
        foot: { x: 128, y: 114 },
      },
    ],
  },
  toes_to_bar: {
    equipKind: 'pullup_bar',
    cycleMs: 2400,
    poses: [
      {
        head: { x: 100, y: 54 },
        shoulder: { x: 100, y: 68 },
        elbow: { x: 100, y: 46 },
        hand: { x: 100, y: 24 },
        hip: { x: 102, y: 104 },
        knee: { x: 96, y: 128 },
        foot: { x: 86, y: 150 },
      },
      {
        head: { x: 84, y: 56 },
        shoulder: { x: 86, y: 70 },
        elbow: { x: 92, y: 46 },
        hand: { x: 100, y: 24 },
        hip: { x: 92, y: 100 },
        knee: { x: 114, y: 66 },
        foot: { x: 104, y: 27 },
      },
      {
        head: { x: 104, y: 54 },
        shoulder: { x: 104, y: 68 },
        elbow: { x: 102, y: 46 },
        hand: { x: 100, y: 24 },
        hip: { x: 108, y: 104 },
        knee: { x: 100, y: 128 },
        foot: { x: 88, y: 150 },
      },
    ],
  },
  hspu: {
    equipKind: 'none',
    cycleMs: 2600,
    poses: [
      {
        head: { x: 100, y: 122 },
        shoulder: { x: 100, y: 108 },
        elbow: { x: 100, y: 132 },
        hand: { x: 100, y: 154 },
        hip: { x: 100, y: 72 },
        knee: { x: 100, y: 46 },
        foot: { x: 100, y: 20 },
      },
      {
        head: { x: 100, y: 146 },
        shoulder: { x: 100, y: 130 },
        elbow: { x: 82, y: 138 },
        hand: { x: 96, y: 154 },
        hip: { x: 100, y: 94 },
        knee: { x: 100, y: 68 },
        foot: { x: 100, y: 42 },
      },
      {
        head: { x: 100, y: 122 },
        shoulder: { x: 100, y: 108 },
        elbow: { x: 100, y: 132 },
        hand: { x: 100, y: 154 },
        hip: { x: 100, y: 72 },
        knee: { x: 100, y: 46 },
        foot: { x: 100, y: 20 },
      },
    ],
  },
  sit_up: {
    equipKind: 'none',
    cycleMs: 2300,
    poses: [
      {
        head: { x: 42, y: 144 },
        shoulder: { x: 58, y: 148 },
        elbow: { x: 42, y: 142 },
        hand: { x: 28, y: 152 },
        hip: { x: 98, y: 150 },
        knee: { x: 124, y: 128 },
        foot: { x: 150, y: 152 },
      },
      {
        head: { x: 112, y: 98 },
        shoulder: { x: 108, y: 114 },
        elbow: { x: 128, y: 124 },
        hand: { x: 150, y: 142 },
        hip: { x: 98, y: 150 },
        knee: { x: 124, y: 128 },
        foot: { x: 150, y: 152 },
      },
      {
        head: { x: 42, y: 144 },
        shoulder: { x: 58, y: 148 },
        elbow: { x: 42, y: 142 },
        hand: { x: 28, y: 152 },
        hip: { x: 98, y: 150 },
        knee: { x: 124, y: 128 },
        foot: { x: 150, y: 152 },
      },
    ],
  },
  jump_rope: {
    equipKind: 'jump_rope',
    cycleMs: 1100,
    poses: [
      {
        head: { x: 100, y: 44 },
        shoulder: { x: 100, y: 60 },
        elbow: { x: 92, y: 84 },
        hand: { x: 112, y: 92 },
        hip: { x: 100, y: 102 },
        knee: { x: 102, y: 130 },
        foot: { x: 100, y: 155 },
      },
      {
        head: { x: 100, y: 26 },
        shoulder: { x: 100, y: 42 },
        elbow: { x: 92, y: 66 },
        hand: { x: 112, y: 74 },
        hip: { x: 100, y: 84 },
        knee: { x: 100, y: 110 },
        foot: { x: 100, y: 136 },
      },
      {
        head: { x: 100, y: 44 },
        shoulder: { x: 100, y: 60 },
        elbow: { x: 92, y: 84 },
        hand: { x: 112, y: 92 },
        hip: { x: 100, y: 102 },
        knee: { x: 102, y: 130 },
        foot: { x: 100, y: 155 },
      },
    ],
  },
  rowing: {
    equipKind: 'rower',
    cycleMs: 2400,
    poses: [
      {
        head: { x: 122, y: 82 },
        shoulder: { x: 114, y: 96 },
        elbow: { x: 132, y: 104 },
        hand: { x: 148, y: 108 },
        hip: { x: 102, y: 128 },
        knee: { x: 124, y: 104 },
        foot: { x: 146, y: 134 },
      },
      {
        head: { x: 54, y: 78 },
        shoulder: { x: 64, y: 94 },
        elbow: { x: 58, y: 112 },
        hand: { x: 84, y: 108 },
        hip: { x: 76, y: 128 },
        knee: { x: 110, y: 130 },
        foot: { x: 146, y: 134 },
      },
      {
        head: { x: 122, y: 82 },
        shoulder: { x: 114, y: 96 },
        elbow: { x: 132, y: 104 },
        hand: { x: 148, y: 108 },
        hip: { x: 102, y: 128 },
        knee: { x: 124, y: 104 },
        foot: { x: 146, y: 134 },
      },
    ],
  },
  running: {
    equipKind: 'none',
    cycleMs: 1200,
    poses: [
      {
        head: { x: 108, y: 42 },
        shoulder: { x: 102, y: 58 },
        elbow: { x: 118, y: 74 },
        hand: { x: 130, y: 66 },
        hip: { x: 96, y: 98 },
        knee: { x: 118, y: 122 },
        foot: { x: 126, y: 148 },
        backKnee: { x: 78, y: 124 },
        backFoot: { x: 62, y: 138 },
      },
      {
        head: { x: 108, y: 38 },
        shoulder: { x: 102, y: 54 },
        elbow: { x: 86, y: 72 },
        hand: { x: 78, y: 80 },
        hip: { x: 96, y: 94 },
        knee: { x: 84, y: 122 },
        foot: { x: 68, y: 142 },
        backKnee: { x: 118, y: 118 },
        backFoot: { x: 128, y: 146 },
      },
      {
        head: { x: 108, y: 42 },
        shoulder: { x: 102, y: 58 },
        elbow: { x: 118, y: 74 },
        hand: { x: 130, y: 66 },
        hip: { x: 96, y: 98 },
        knee: { x: 118, y: 122 },
        foot: { x: 126, y: 148 },
        backKnee: { x: 78, y: 124 },
        backFoot: { x: 62, y: 138 },
      },
    ],
  },
  lunge: {
    equipKind: 'none',
    cycleMs: 2400,
    poses: [
      {
        head: { x: 100, y: 42 },
        shoulder: { x: 98, y: 60 },
        elbow: { x: 98, y: 82 },
        hand: { x: 100, y: 102 },
        hip: { x: 98, y: 102 },
        knee: { x: 100, y: 129 },
        foot: { x: 100, y: 155 },
        backKnee: { x: 98, y: 129 },
        backFoot: { x: 98, y: 155 },
      },
      {
        head: { x: 100, y: 68 },
        shoulder: { x: 98, y: 84 },
        elbow: { x: 98, y: 106 },
        hand: { x: 104, y: 118 },
        hip: { x: 96, y: 124 },
        knee: { x: 128, y: 124 },
        foot: { x: 128, y: 155 },
        backKnee: { x: 76, y: 152 },
        backFoot: { x: 52, y: 154 },
      },
      {
        head: { x: 100, y: 42 },
        shoulder: { x: 98, y: 60 },
        elbow: { x: 98, y: 82 },
        hand: { x: 100, y: 102 },
        hip: { x: 98, y: 102 },
        knee: { x: 100, y: 129 },
        foot: { x: 100, y: 155 },
        backKnee: { x: 98, y: 129 },
        backFoot: { x: 98, y: 155 },
      },
    ],
  },
};

interface MovementAnimationProps {
  media: MovementMedia;
  movementId?: string;
  mediaBaseUrl?: string;
  coachOverride?: CoachVideoOverride;
  compact?: boolean;
  movementName?: string;
  autoPlay?: boolean;
}

function getInitialReducedMotion(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export const MovementAnimation: React.FC<MovementAnimationProps> = ({
  media,
  movementId,
  mediaBaseUrl,
  coachOverride,
  compact = false,
  movementName = 'Hareket',
  autoPlay = true,
}) => {
  const resolvedVideo = useMemo(
    () =>
      resolveMovementVideoSource({
        movementId,
        overrideUrl: coachOverride?.videoUrl,
        overrideCoachNote: coachOverride?.coachNote,
        defaultMediaUrl: media.videoUrl,
        mediaBaseUrl,
      }),
    [movementId, coachOverride?.videoUrl, coachOverride?.coachNote, media.videoUrl, mediaBaseUrl]
  );

  const sourceKey = `${movementId ?? ''}|${media.animationKey}|${resolvedVideo?.src ?? ''}`;

  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(getInitialReducedMotion);
  const [manualModeState, setManualModeState] = useState<{
    key: string;
    value: 'animation' | 'video' | null;
  }>({ key: sourceKey, value: null });
  const [failedSrcState, setFailedSrcState] = useState<{
    key: string;
    value: string | null;
  }>({ key: sourceKey, value: null });
  const [playOverride, setPlayOverride] = useState<{
    key: string;
    value: boolean;
  } | null>(null);
  const [interactState, setInteractState] = useState<{
    key: string;
    active: boolean;
  }>({ key: sourceKey, active: false });
  const [slowMo, setSlowMo] = useState(false);
  const [progressState, setProgressState] = useState<{
    key: string;
    value: number;
  }>({ key: sourceKey, value: 0 });

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return;
    const mql = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleChange = (event: MediaQueryListEvent) => {
      setPrefersReducedMotion(event.matches);
      if (event.matches) {
        setPlayOverride(null);
        setInteractState({ key: sourceKey, active: false });
      }
    };
    if (typeof mql.addEventListener === 'function') {
      mql.addEventListener('change', handleChange);
      return () => mql.removeEventListener('change', handleChange);
    }
    mql.addListener(handleChange);
    return () => mql.removeListener(handleChange);
  }, [sourceKey]);

  const manualMode = manualModeState.key === sourceKey ? manualModeState.value : null;
  const failedSrc = failedSrcState.key === sourceKey ? failedSrcState.value : null;
  const isPlaying =
    playOverride && playOverride.key === sourceKey
      ? playOverride.value
      : autoPlay && !prefersReducedMotion;
  const isInteracting = interactState.key === sourceKey ? interactState.active : false;
  const rawProgress = progressState.key === sourceKey ? progressState.value : 0;

  const videoAvailable = Boolean(resolvedVideo && failedSrc !== resolvedVideo.src);
  const viewMode: 'animation' | 'video' =
    compact || !videoAvailable
      ? 'animation'
      : manualMode ?? (resolvedVideo ? 'video' : 'animation');

  const rig =
    RIG_LIBRARY[media.animationKey] ??
    EXTRA_RIG_LIBRARY[media.animationKey] ??
    RIG_LIBRARY.air_squat;

  const shouldAnimate =
    viewMode === 'animation' &&
    (autoPlay
      ? isPlaying
      : !prefersReducedMotion && (isInteracting || isPlaying));

  useEffect(() => {
    if (!shouldAnimate) return;
    let frameId = 0;
    let lastTime = performance.now();
    const cycle = rig.cycleMs * (slowMo ? 2.1 : 1);

    const tick = (now: number) => {
      const delta = now - lastTime;
      lastTime = now;
      setProgressState((prev) => ({
        key: sourceKey,
        value: ((prev.key === sourceKey ? prev.value : 0) + delta / cycle) % 1,
      }));
      frameId = requestAnimationFrame(tick);
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [shouldAnimate, slowMo, rig.cycleMs, sourceKey]);

  const displayProgress = !shouldAnimate && !autoPlay ? 0 : rawProgress;

  const { pose, activePhaseIndex } = useMemo(() => {
    const [p0, p1, p2] = rig.poses;
    if (displayProgress < 0.38) {
      return { pose: interpolatePose(p0, p1, displayProgress / 0.38), activePhaseIndex: 0 };
    }
    if (displayProgress < 0.72) {
      return {
        pose: interpolatePose(p1, p2, (displayProgress - 0.38) / 0.34),
        activePhaseIndex: 1,
      };
    }
    return {
      pose: interpolatePose(p2, p0, (displayProgress - 0.72) / 0.28),
      activePhaseIndex: 2,
    };
  }, [displayProgress, rig.poses]);

  const ropeAngle = displayProgress * Math.PI * 4;
  const ropeControlY = 92 + Math.sin(ropeAngle) * 76;

  const interactionProps = !autoPlay
    ? {
        onMouseEnter: () => setInteractState({ key: sourceKey, active: true }),
        onMouseLeave: () => setInteractState({ key: sourceKey, active: false }),
        onFocus: () => setInteractState({ key: sourceKey, active: true }),
        onBlur: () => setInteractState({ key: sourceKey, active: false }),
        onClick: () =>
          setInteractState((prev) => ({
            key: sourceKey,
            active: prev.key === sourceKey ? !prev.active : true,
          })),
      }
    : {};

  const svgGraphic = (
    <svg
      viewBox="0 0 200 175"
      className="rig-svg"
      role="img"
      aria-label={`${movementName} temsili hareket animasyonu`}
      {...interactionProps}
    >
      {/* Zemin çizgisi */}
      <line x1="16" y1="156" x2="184" y2="156" className="rig-floor" />

      {/* Statik Ekipmanlar */}
      {rig.equipKind === 'pullup_bar' && (
        <g>
          <line x1="48" y1="22" x2="152" y2="22" className="rig-equip" strokeWidth="6" />
          <line x1="54" y1="22" x2="54" y2="156" className="rig-equip-muted" strokeDasharray="3 5" />
          <line x1="146" y1="22" x2="146" y2="156" className="rig-equip-muted" strokeDasharray="3 5" />
        </g>
      )}

      {rig.equipKind === 'rings' && pose.equip && (
        <g>
          <line x1={pose.equip.x} y1="6" x2={pose.equip.x} y2={pose.equip.y - 8} stroke="var(--border-strong)" strokeWidth="2.5" />
          <circle cx={pose.equip.x} cy={pose.equip.y} r="8" fill="none" stroke="var(--accent)" strokeWidth="3.5" />
        </g>
      )}

      {rig.equipKind === 'rope' && (
        <g>
          <line x1="100" y1="6" x2="100" y2="156" stroke="var(--accent)" strokeWidth="5" strokeDasharray="6 3" />
          <circle cx="100" cy="10" r="4" fill="var(--text-primary)" />
        </g>
      )}

      {rig.equipKind === 'bike' && (
        <g>
          {/* Çerçeve ve sele */}
          <line x1="66" y1="154" x2="152" y2="154" stroke="var(--border-strong)" strokeWidth="3" />
          <line x1="76" y1="98" x2="88" y2="154" stroke="var(--border-strong)" strokeWidth="3.5" />
          <line x1="66" y1="98" x2="86" y2="98" stroke="var(--text-primary)" strokeWidth="4" strokeLinecap="round" />
          <line x1="82" y1="130" x2="136" y2="122" stroke="var(--border-strong)" strokeWidth="3" />
          {/* Fan tekeri */}
          <circle cx="140" cy="122" r="22" fill="none" stroke="var(--accent)" strokeWidth="3" />
          <circle cx="140" cy="122" r="5" fill="var(--accent)" />
          {/* Hareketli kol */}
          {pose.equip && (
            <line
              x1="136"
              y1="116"
              x2={pose.equip.x}
              y2={pose.equip.y}
              stroke="var(--accent)"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
          )}
        </g>
      )}

      {rig.equipKind === 'box' && (
        <g>
          <rect
            x="98"
            y="114"
            width="60"
            height="42"
            rx="4"
            fill="var(--bg-elevated)"
            stroke="var(--accent)"
            strokeWidth="3"
          />
          <line x1="98" y1="126" x2="158" y2="126" stroke="var(--border-strong)" strokeWidth="1.5" />
        </g>
      )}

      {rig.equipKind === 'wall_ball' && (
        <g>
          <line x1="166" y1="14" x2="166" y2="156" stroke="var(--border-strong)" strokeWidth="4" />
          <line x1="160" y1="28" x2="170" y2="28" stroke="var(--accent)" strokeWidth="4" />
        </g>
      )}

      {rig.equipKind === 'rower' && (
        <g>
          <line x1="46" y1="138" x2="156" y2="138" stroke="var(--border-strong)" strokeWidth="4" />
          <circle cx="158" cy="126" r="14" fill="none" stroke="var(--accent)" strokeWidth="3" />
          <line
            x1={pose.hand.x}
            y1={pose.hand.y}
            x2="154"
            y2="118"
            stroke="var(--accent)"
            strokeWidth="2.5"
          />
        </g>
      )}

      {/* Arka bacak (koşu, lunge, split jerk için) */}
      {pose.backKnee && pose.backFoot && (
        <polyline
          points={`${pose.hip.x},${pose.hip.y} ${pose.backKnee.x},${pose.backKnee.y} ${pose.backFoot.x},${pose.backFoot.y}`}
          stroke="var(--text-muted)"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      )}

      {/* Ön Bacak */}
      <polyline
        points={`${pose.hip.x},${pose.hip.y} ${pose.knee.x},${pose.knee.y} ${pose.foot.x},${pose.foot.y}`}
        className="rig-body"
      />

      {/* Gövde (Omurga) */}
      <line
        x1={pose.hip.x}
        y1={pose.hip.y}
        x2={pose.shoulder.x}
        y2={pose.shoulder.y}
        className="rig-body"
        strokeWidth="6"
      />

      {/* Kol */}
      <polyline
        points={`${pose.shoulder.x},${pose.shoulder.y} ${pose.elbow.x},${pose.elbow.y} ${pose.hand.x},${pose.hand.y}`}
        className="rig-body"
        strokeWidth="4.5"
      />

      {/* Baş */}
      <circle cx={pose.head.x} cy={pose.head.y} r="10.5" className="rig-head" />

      {/* Eklem Vurguları */}
      <circle cx={pose.hip.x} cy={pose.hip.y} r="3.5" fill="var(--accent)" />
      <circle cx={pose.shoulder.x} cy={pose.shoulder.y} r="3" fill="var(--accent)" />

      {/* Dinamik Ekipmanlar */}
      {rig.equipKind === 'barbell' && pose.equip && (
        <g>
          <circle
            cx={pose.equip.x}
            cy={pose.equip.y}
            r="14"
            fill="var(--accent-soft)"
            stroke="var(--accent)"
            strokeWidth="3.5"
          />
          <circle cx={pose.equip.x} cy={pose.equip.y} r="3.5" fill="var(--text-primary)" />
        </g>
      )}

      {rig.equipKind === 'kettlebell' && pose.equip && (
        <g>
          <circle cx={pose.equip.x} cy={pose.equip.y} r="9" fill="var(--accent)" />
          <circle
            cx={pose.equip.x}
            cy={pose.equip.y - 8}
            r="4.5"
            fill="none"
            stroke="var(--accent)"
            strokeWidth="2.5"
          />
        </g>
      )}

      {rig.equipKind === 'dumbbell' && pose.equip && (
        <g>
          <line
            x1={pose.equip.x - 10}
            y1={pose.equip.y}
            x2={pose.equip.x + 10}
            y2={pose.equip.y}
            stroke="var(--text-primary)"
            strokeWidth="3"
          />
          <rect x={pose.equip.x - 12} y={pose.equip.y - 6} width="5" height="12" rx="1.5" fill="var(--accent)" />
          <rect x={pose.equip.x + 7} y={pose.equip.y - 6} width="5" height="12" rx="1.5" fill="var(--accent)" />
        </g>
      )}

      {rig.equipKind === 'wall_ball' && pose.ball && (
        <circle
          cx={pose.ball.x}
          cy={pose.ball.y}
          r="11"
          fill="var(--accent)"
          stroke="var(--text-primary)"
          strokeWidth="2"
        />
      )}

      {rig.equipKind === 'jump_rope' && (
        <path
          d={`M ${pose.hand.x} ${pose.hand.y} Q 100 ${ropeControlY} ${pose.hand.x - 24} ${pose.hand.y}`}
          fill="none"
          stroke="var(--accent)"
          strokeWidth="2.5"
          strokeDasharray="4 2"
        />
      )}
    </svg>
  );

  if (compact) {
    return svgGraphic;
  }

  return (
    <div className="anim-stage-box">
      <div className="anim-viewport">
        {viewMode === 'video' && resolvedVideo ? (
          resolvedVideo.kind === 'youtube' || resolvedVideo.kind === 'cloudflare_stream' ? (
            <iframe
              src={resolvedVideo.src}
              title={`${movementName} — ${resolvedVideo.providerLabel}`}
              style={{ width: '100%', height: '100%', border: 'none' }}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <video
              key={resolvedVideo.src}
              src={resolvedVideo.src}
              controls
              loop
              muted={resolvedVideo.isAutoFromBaseUrl}
              autoPlay={resolvedVideo.isAutoFromBaseUrl}
              playsInline
              onError={() => setFailedSrcState({ key: sourceKey, value: resolvedVideo.src })}
              style={{ width: '100%', height: '100%', objectFit: 'contain', background: '#000' }}
            />
          )
        ) : (
          svgGraphic
        )}
      </div>

      {viewMode === 'animation' && (
        <div className="phase-track">
          {media.animationPhases.map((phase, idx) => (
            <div key={phase} className={`phase-step ${activePhaseIndex === idx ? 'active' : ''}`}>
              {idx + 1}. {phase}
            </div>
          ))}
        </div>
      )}

      <div className="anim-controls">
        {viewMode === 'animation' ? (
          <div className="row" style={{ gap: 6 }}>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => setPlayOverride({ key: sourceKey, value: !isPlaying })}
            >
              {isPlaying ? <Pause size={14} /> : <Play size={14} />}
              {isPlaying ? 'Duraklat' : 'Oynat'}
            </button>
            <button
              type="button"
              className={`btn btn-sm ${slowMo ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => setSlowMo((s) => !s)}
            >
              <Gauge size={14} />
              {slowMo ? '0.5x Açık' : '0.5x Yavaş'}
            </button>
          </div>
        ) : (
          <span
            className={`tag ${
              resolvedVideo?.sourceOrigin === 'sample_demo' ? 'tag-gold' : 'tag-work'
            }`}
          >
            {resolvedVideo?.providerLabel ?? 'Hoca Onaylı Video'}
          </span>
        )}

        <div className="row" style={{ gap: 6 }}>
          {videoAvailable ? (
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() =>
                setManualModeState({
                  key: sourceKey,
                  value: viewMode === 'animation' ? 'video' : 'animation',
                })
              }
            >
              {viewMode === 'animation' ? <Video size={14} /> : <Activity size={14} />}
              {viewMode === 'animation' ? 'Video' : 'Animasyon'}
            </button>
          ) : (
            <span className="text-xs muted">
              {failedSrc ? 'Video henüz yüklenmedi · Temsili' : 'Temsili Çizim'}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};
