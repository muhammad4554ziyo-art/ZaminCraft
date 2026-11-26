// ============================================================
// components/simulator/FarmScene3D.tsx
// Flagship 60 FPS In-Game 3D Farm & Subsurface Moisture Diorama
// Features:
//  - Continuous `useFrame` THREE.MathUtils.lerp crop growth (zero stage popping)
//  - Real-Time Growth Play / Pause with 1x | 2x | 4x speed controller
//  - Sculpted ExtrudeGeometry trapezoidal furrow ridges
//  - Reflective meshPhysicalMaterial irrigation channels filling dynamically
//  - PBR wet-soil darkening & roughness transition + falling rain & mist
// ============================================================
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import {
  ContactShadows,
  Environment,
  Lightformer,
  OrbitControls,
} from '@react-three/drei';
import * as THREE from 'three';
import {
  AlertTriangle,
  Box,
  Droplets,
  Grid,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { GlassCard } from '../ui/GlassCard';
import { Badge } from '../ui/Badge';
import { FarmCanvas } from './FarmCanvas';
import { CanvasErrorBoundary } from '../ui/CanvasErrorBoundary';
import { useGameStore, type PlaybackSpeed } from '../../stores/useGameStore';
import { translateCropStage, useTranslation } from '../../i18n';
import { advanceWeek } from '../../api/client';
import { isWebGLAvailable } from '../../utils/webgl';
import type { CropId, CropStage } from '../../types';

type OrbitControlsHandle = React.ComponentRef<typeof OrbitControls>;

interface FarmScene3DProps {
  week: number;
  moisturePct: number;
  cropId: CropId;
  cropStage: CropStage;
  irrigationAppliedMm: number;
  fertilizerApplied: boolean;
  healthScore: number;
  regionName?: string;
}

const ROW_X = [-1.65, -0.99, -0.33, 0.33, 0.99, 1.65];
const CHANNEL_X = [-1.32, -0.66, 0.0, 0.66, 1.32];
const PLANT_Z = [-1.58, -0.79, 0.0, 0.79, 1.58];

interface PlantSlot {
  id: number;
  x: number;
  z: number;
  rotY: number;
  scaleVar: number;
  phase: number;
}

const PLANT_SLOTS: PlantSlot[] = (() => {
  const slots: PlantSlot[] = [];
  let idx = 0;
  for (const x of ROW_X) {
    for (const z of PLANT_Z) {
      const seed = Math.sin(idx * 19.37 + 7.13) * 43758.5453;
      const frac = seed - Math.floor(seed);
      slots.push({
        id: idx,
        x: x + (frac - 0.5) * 0.06,
        z: z + (((frac * 1.7) % 1) - 0.5) * 0.08,
        rotY: frac * Math.PI * 2,
        scaleVar: 0.9 + frac * 0.22,
        phase: frac * Math.PI * 2,
      });
      idx += 1;
    }
  }
  return slots;
})();

function expLerpFactor(delta: number, speed: number): number {
  return 1 - Math.exp(-Math.min(delta, 0.1) * speed);
}

function getContinuousGrowthMetrics(stage: CropStage, week: number) {
  const weekNorm = Math.min(1, Math.max(0.02, week / 20));
  let stageFloor = 0.04;
  switch (stage) {
    case "Urug'":
      stageFloor = week === 0 ? 0.03 : 0.12;
      break;
    case "Ko'chat":
      stageFloor = 0.26;
      break;
    case 'Vegetativ':
      stageFloor = 0.52;
      break;
    case 'Gullash':
      stageFloor = 0.76;
      break;
    case 'Pishib yetilish':
      stageFloor = 0.91;
      break;
    case 'Hosil':
      stageFloor = 1.0;
      break;
  }
  const growth = Math.max(weekNorm, stageFloor);
  // Seed shrinks cleanly once germination passes ~0.22
  const seedScale = Math.max(0.18, 1.0 - THREE.MathUtils.clamp((growth - 0.08) * 3.5, 0, 0.82));
  // Sprout emerges during 0.05..0.38
  const sproutScale = THREE.MathUtils.clamp((growth - 0.04) / 0.22, 0.001, 1.0);
  // Main stem/canopy reaches full height smoothly
  const stemScale = THREE.MathUtils.clamp((growth - 0.14) / 0.86, 0.02, 1.0);
  // Leaves unfold continuously as vegetative phase grows
  const leafSpread = THREE.MathUtils.clamp((growth - 0.18) / 0.55, 0.05, 1.0);
  // Flowers / grain ears / bolls emerge continuously from ~0.62 -> 1.0
  const fruitScale = THREE.MathUtils.clamp((growth - 0.6) / 0.36, 0.001, 1.0);

  return { growth, seedScale, sproutScale, stemScale, leafSpread, fruitScale };
}

function getSoilColorTarget(moisturePct: number): THREE.Color {
  const m = Math.max(0, Math.min(100, moisturePct)) / 100;
  const dry = new THREE.Color('#a16207');
  const loam = new THREE.Color('#5a3e24');
  const wet = new THREE.Color('#193326');
  if (m < 0.45) {
    return dry.clone().lerp(loam, m / 0.45);
  }
  return loam.clone().lerp(wet, (m - 0.45) / 0.55);
}

function getFoliageColorTarget(
  cropId: CropId,
  stage: CropStage,
  moisturePct: number,
  healthScore: number,
  fertilizerApplied: boolean
): THREE.Color {
  if (moisturePct < 22 || healthScore < 35) {
    return new THREE.Color('#a16207'); // Severe dry yellowing
  }
  if (moisturePct < 28 || healthScore < 48) {
    return new THREE.Color('#ca8a04'); // Drought stress amber-yellow
  }
  if (cropId === 'wheat' && (stage === 'Pishib yetilish' || stage === 'Hosil')) {
    return new THREE.Color('#d97706'); // Golden wheat maturity
  }
  if (stage === 'Hosil' && cropId !== 'alfalfa') {
    return new THREE.Color('#65a30d'); // Late-season chartreuse-green
  }
  if (fertilizerApplied || healthScore >= 82) {
    return new THREE.Color('#10b981'); // Vigorous emerald
  }
  return new THREE.Color('#16a34a');
}

function getFruitColorTarget(cropId: CropId, stage: CropStage, growth: number): THREE.Color {
  const isMature = stage === 'Pishib yetilish' || stage === 'Hosil' || growth >= 0.88;
  switch (cropId) {
    case 'cotton':
      return new THREE.Color(isMature ? '#f8fafc' : '#fde047');
    case 'wheat':
      return new THREE.Color(isMature ? '#f59e0b' : '#a3e635');
    case 'corn':
      return new THREE.Color(isMature ? '#facc15' : '#84cc16');
    case 'sorghum':
      return new THREE.Color(isMature ? '#c2410c' : '#ea580c');
    case 'alfalfa':
      return new THREE.Color('#a855f7');
    case 'rice':
      return new THREE.Color(isMature ? '#eab308' : '#84cc16');
    case 'vineyard':
      return new THREE.Color(isMature ? '#7e22ce' : '#a3e635');
    case 'orchard':
      return new THREE.Color(isMature ? '#ef4444' : '#f9a8d4');
    case 'melon':
      return new THREE.Color(isMature ? '#eab308' : '#15803d');
    case 'vegetable':
      return new THREE.Color(isMature ? '#dc2626' : '#facc15');
  }
}

// ============================================================
// Sculpted Terrain Diorama with Extruded Furrow Ridges
// & Reflective meshPhysicalMaterial Water Channels
// ============================================================
interface TerrainBlockProps {
  moisturePct: number;
  irrigationAppliedMm: number;
}

const TerrainBlock: React.FC<TerrainBlockProps> = ({ moisturePct, irrigationAppliedMm }) => {
  const topSoilMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const waterTableRef = useRef<THREE.Mesh>(null);
  const channelGroupRef = useRef<THREE.Group>(null);

  const furrowMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: '#47311d', roughness: 0.9, metalness: 0.0 }),
    []
  );

  // Trapezoidal beveled agricultural berm profile extruded along Z
  const furrowGeo = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(-0.22, 0.0);
    shape.lineTo(0.22, 0.0);
    shape.lineTo(0.15, 0.085);
    shape.lineTo(-0.15, 0.085);
    shape.closePath();

    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: 4.3,
      bevelEnabled: true,
      bevelThickness: 0.014,
      bevelSize: 0.012,
      bevelSegments: 2,
    });
    geo.translate(0, 0, -2.15);
    return geo;
  }, []);

  useEffect(() => {
    return () => {
      furrowMat.dispose();
      furrowGeo.dispose();
    };
  }, [furrowMat, furrowGeo]);

  const targetSoilColor = useMemo(() => getSoilColorTarget(moisturePct), [moisturePct]);
  const moistureFrac = Math.max(0.04, Math.min(1.0, moisturePct / 100));

  // Target soil PBR parameters: parched cracked earth vs wet reflective loam
  const targetRoughness = moisturePct < 28 ? 0.94 : moisturePct >= 60 ? 0.48 : 0.76;
  const targetMetalness = irrigationAppliedMm > 0 ? 0.08 : moisturePct >= 58 ? 0.04 : 0.0;

  // Water level inside the furrow irrigation channels (fills during irrigation or high moisture)
  const targetChannelLevel = THREE.MathUtils.clamp(
    (irrigationAppliedMm > 0 ? 0.55 + Math.min(irrigationAppliedMm, 75) / 170 : 0) +
      Math.max(0, (moisturePct - 44) / 60),
    0.04,
    1.0
  );

  useFrame((state, delta) => {
    const k = expLerpFactor(delta, 4.5);

    if (topSoilMatRef.current) {
      topSoilMatRef.current.color.lerp(targetSoilColor, k);
      topSoilMatRef.current.roughness = THREE.MathUtils.lerp(
        topSoilMatRef.current.roughness,
        targetRoughness,
        k
      );
      topSoilMatRef.current.metalness = THREE.MathUtils.lerp(
        topSoilMatRef.current.metalness,
        targetMetalness,
        k
      );
    }

    // All 6 furrow ridges share furrowMat — smoothly darken and wet with moisture
    const furrowTarget = targetSoilColor.clone().multiplyScalar(0.84);
    furrowMat.color.lerp(furrowTarget, k);
    furrowMat.roughness = THREE.MathUtils.lerp(
      furrowMat.roughness,
      Math.min(0.96, targetRoughness + 0.04),
      k
    );
    furrowMat.metalness = THREE.MathUtils.lerp(furrowMat.metalness, targetMetalness, k);

    // Subsurface groundwater band
    if (waterTableRef.current) {
      const maxH = 0.44;
      const targetH = Math.max(0.025, moistureFrac * maxH);
      waterTableRef.current.scale.y = THREE.MathUtils.lerp(
        waterTableRef.current.scale.y,
        targetH,
        k
      );
      waterTableRef.current.position.y = -0.48 + waterTableRef.current.scale.y / 2;

      const mat = waterTableRef.current.material as THREE.MeshStandardMaterial;
      const waterCol = new THREE.Color(moisturePct < 28 ? '#f59e0b' : '#0ea5e9');
      const emissiveCol = new THREE.Color(moisturePct < 28 ? '#b45309' : '#0284c7');
      mat.color.lerp(waterCol, k);
      mat.emissive.lerp(emissiveCol, k);
    }

    // Reflective surface irrigation channels fill & ripple continuously
    if (channelGroupRef.current) {
      const ripple =
        irrigationAppliedMm > 0 ? Math.sin(state.clock.elapsedTime * 5.2) * 0.004 : 0;
      channelGroupRef.current.children.forEach((child, idx) => {
        const mesh = child as THREE.Mesh;
        const targetSy = Math.max(0.05, targetChannelLevel);
        mesh.scale.y = THREE.MathUtils.lerp(mesh.scale.y, targetSy, k);
        mesh.position.y = 0.046 + mesh.scale.y * 0.018 + ripple * (idx % 2 === 0 ? 1 : -1);
        const pmat = mesh.material as THREE.MeshPhysicalMaterial;
        const targetOp = irrigationAppliedMm > 0 ? 0.88 : moisturePct >= 48 ? 0.58 : 0.14;
        pmat.opacity = THREE.MathUtils.lerp(pmat.opacity, targetOp, k);
      });
    }
  });

  const droughtLineY = -0.48 + 0.28 * 0.44;

  return (
    <group>
      {/* Diorama slate plinth */}
      <mesh position={[0, -0.94, 0]} receiveShadow>
        <boxGeometry args={[5.05, 0.16, 5.05]} />
        <meshStandardMaterial color="#0b1322" roughness={0.78} metalness={0.28} />
      </mesh>

      {/* Deep bedrock stratum */}
      <mesh position={[0, -0.68, 0]} castShadow receiveShadow>
        <boxGeometry args={[4.6, 0.38, 4.6]} />
        <meshStandardMaterial color="#1e293b" roughness={0.92} />
      </mesh>

      {/* Root-zone subsoil stratum */}
      <mesh position={[0, -0.26, 0]} castShadow receiveShadow>
        <boxGeometry args={[4.58, 0.46, 4.58]} />
        <meshStandardMaterial color="#3b281c" roughness={0.95} />
      </mesh>

      {/* Dynamic subsurface water table cutaway */}
      <mesh ref={waterTableRef} position={[0, -0.36, 0]} scale={[1, 0.22, 1]}>
        <boxGeometry args={[4.62, 1, 4.62]} />
        <meshStandardMaterial
          color="#0ea5e9"
          emissive="#0284c7"
          emissiveIntensity={0.44}
          transparent
          opacity={0.74}
          roughness={0.18}
          metalness={0.14}
        />
      </mesh>

      {/* 28% drought risk rim */}
      <mesh position={[0, droughtLineY, 0]}>
        <boxGeometry args={[4.65, 0.016, 4.65]} />
        <meshBasicMaterial color="#ef4444" transparent opacity={0.88} />
      </mesh>

      {/* Arable topsoil bed */}
      <mesh position={[0, 0.0, 0]} receiveShadow castShadow>
        <boxGeometry args={[4.64, 0.09, 4.64]} />
        <meshStandardMaterial ref={topSoilMatRef} color="#5a3e24" roughness={0.88} metalness={0.0} />
      </mesh>

      {/* 6 Sculpted ExtrudeGeometry trapezoidal furrow ridges */}
      {ROW_X.map((rx, i) => (
        <mesh
          key={i}
          geometry={furrowGeo}
          material={furrowMat}
          position={[rx, 0.04, 0]}
          castShadow
          receiveShadow
        />
      ))}

      {/* 5 Reflective Physical-Material Irrigation Channels between furrows */}
      <group ref={channelGroupRef}>
        {CHANNEL_X.map((cx, i) => (
          <mesh key={i} position={[cx, 0.052, 0]} scale={[1, 0.15, 1]}>
            <boxGeometry args={[0.2, 0.036, 4.26]} />
            <meshPhysicalMaterial
              color="#0284c7"
              emissive="#0369a1"
              emissiveIntensity={0.22}
              roughness={0.08}
              metalness={0.05}
              transmission={0.5}
              thickness={0.35}
              ior={1.333}
              clearcoat={1.0}
              clearcoatRoughness={0.06}
              transparent
              opacity={0.25}
            />
          </mesh>
        ))}
      </group>
    </group>
  );
};

// ============================================================
// Continuous 60 FPS Lerped Crop Plant Rig (Zero Popping)
// ============================================================
interface CropPlantRigProps {
  slot: PlantSlot;
  cropId: CropId;
  stage: CropStage;
  week: number;
  moisturePct: number;
  healthScore: number;
  fertilizerApplied: boolean;
}

const CropPlantRig: React.FC<CropPlantRigProps> = ({
  slot,
  cropId,
  stage,
  week,
  moisturePct,
  healthScore,
  fertilizerApplied,
}) => {
  const rootRef = useRef<THREE.Group>(null);
  const seedRef = useRef<THREE.Mesh>(null);
  const sproutRef = useRef<THREE.Group>(null);
  const stemGroupRef = useRef<THREE.Group>(null);
  const leavesGroupRef = useRef<THREE.Group>(null);
  const fruitGroupRef = useRef<THREE.Group>(null);

  const foliageMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: '#16a34a', roughness: 0.65, metalness: 0.02 }),
    []
  );
  const fruitMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: '#facc15', roughness: 0.48, metalness: 0.04 }),
    []
  );
  const stemWoodMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: '#78350f', roughness: 0.84 }),
    []
  );

  useEffect(() => {
    return () => {
      foliageMat.dispose();
      fruitMat.dispose();
      stemWoodMat.dispose();
    };
  }, [foliageMat, fruitMat, stemWoodMat]);

  const animRef = useRef({
    seedScale: 1.0,
    sproutScale: 0.001,
    stemScale: 0.02,
    leafSpread: 0.05,
    fruitScale: 0.001,
    droop: 0.0,
  });

  const targets = useMemo(
    () => getContinuousGrowthMetrics(stage, week),
    [stage, week]
  );

  const targetFoliageCol = useMemo(
    () => getFoliageColorTarget(cropId, stage, moisturePct, healthScore, fertilizerApplied),
    [cropId, stage, moisturePct, healthScore, fertilizerApplied]
  );

  const targetFruitCol = useMemo(
    () => getFruitColorTarget(cropId, stage, targets.growth),
    [cropId, stage, targets.growth]
  );

  const isStressed = moisturePct < 28 || healthScore < 42;
  const maxHeight =
    cropId === 'corn'
      ? 0.92
      : cropId === 'orchard'
      ? 0.96
      : cropId === 'vineyard'
      ? 0.85
      : cropId === 'sorghum'
      ? 0.82
      : cropId === 'wheat' || cropId === 'rice'
      ? 0.62
      : cropId === 'cotton' || cropId === 'vegetable'
      ? 0.56
      : cropId === 'melon'
      ? 0.28
      : 0.4;

  useFrame((state, delta) => {
    const kMorph = expLerpFactor(delta, 3.6);
    const kColor = expLerpFactor(delta, 4.2);
    const a = animRef.current;

    a.seedScale = THREE.MathUtils.lerp(a.seedScale, targets.seedScale, kMorph);
    a.sproutScale = THREE.MathUtils.lerp(a.sproutScale, targets.sproutScale, kMorph);
    a.stemScale = THREE.MathUtils.lerp(a.stemScale, targets.stemScale, kMorph);
    a.leafSpread = THREE.MathUtils.lerp(a.leafSpread, targets.leafSpread, kMorph);
    a.fruitScale = THREE.MathUtils.lerp(a.fruitScale, targets.fruitScale, kMorph);
    a.droop = THREE.MathUtils.lerp(a.droop, isStressed ? 0.16 : 0.0, kMorph);

    // Organic traveling wind gust + individual micro-sway
    const t = state.clock.elapsedTime;
    const gustWave = Math.sin(t * 0.85 - slot.z * 0.7 - slot.x * 0.45);
    const flutter = Math.sin(t * 2.1 + slot.phase) * 0.5;
    const swayAmp = 0.015 + a.stemScale * 0.042;
    if (rootRef.current) {
      rootRef.current.rotation.z = (gustWave * 0.7 + flutter * 0.3) * swayAmp;
      rootRef.current.rotation.x = a.droop + Math.cos(t * 1.4 + slot.phase) * 0.016;
    }

    if (seedRef.current) {
      seedRef.current.scale.setScalar(a.seedScale);
    }

    if (sproutRef.current) {
      const spS = a.sproutScale * (1 - Math.max(0, (a.stemScale - 0.35) * 0.6));
      sproutRef.current.scale.setScalar(Math.max(0.001, spS));
    }

    if (stemGroupRef.current) {
      const sy = Math.max(0.001, a.stemScale);
      const sxz = 0.45 + a.stemScale * 0.55;
      stemGroupRef.current.scale.set(sxz, sy, sxz);
    }

    if (leavesGroupRef.current) {
      leavesGroupRef.current.children.forEach((child) => {
        const ls = 0.2 + a.leafSpread * 0.8;
        child.scale.setScalar(ls);
        // Smoothly unfurl leaf branches outward as plant develops
        child.rotation.z = THREE.MathUtils.lerp(-1.18, -0.45, a.leafSpread);
      });
    }

    if (fruitGroupRef.current) {
      const fs = Math.max(0.001, a.fruitScale);
      fruitGroupRef.current.scale.setScalar(fs);
    }

    foliageMat.color.lerp(targetFoliageCol, kColor);
    fruitMat.color.lerp(targetFruitCol, kColor);
  });

  const leaves = useMemo(() => {
    if (cropId === 'corn' || cropId === 'sorghum') {
      return [0, 1, 2, 3].map((li) => ({
        y: maxHeight * (0.28 + li * 0.16),
        yaw: li * 1.57 + 0.3,
        len: (cropId === 'corn' ? 0.25 : 0.22) * slot.scaleVar,
      }));
    }
    return [];
  }, [cropId, maxHeight, slot.scaleVar]);

  return (
    <group
      ref={rootRef}
      position={[slot.x, 0.12, slot.z]}
      rotation={[0, slot.rotY, 0]}
      scale={slot.scaleVar}
    >
      {/* 1. Seed mound (shrinks gracefully during emergence) */}
      <mesh ref={seedRef} position={[0, 0.015, 0]} castShadow material={stemWoodMat}>
        <sphereGeometry args={[0.048, 8, 6]} />
      </mesh>

      {/* 2. Continuous emerging sprout cotyledons */}
      <group ref={sproutRef} scale={0.001}>
        <mesh position={[0, 0.05, 0]} castShadow material={foliageMat}>
          <cylinderGeometry args={[0.01, 0.016, 0.1, 6]} />
        </mesh>
        <mesh position={[0.036, 0.095, 0]} rotation={[0, 0, -0.55]} castShadow material={foliageMat}>
          <boxGeometry args={[0.072, 0.012, 0.035]} />
        </mesh>
        <mesh position={[-0.036, 0.095, 0]} rotation={[0, 0, 0.55]} castShadow material={foliageMat}>
          <boxGeometry args={[0.072, 0.012, 0.035]} />
        </mesh>
      </group>

      {/* 3. Main continuously scaling crop body (pivot at soil line y=0) */}
      <group ref={stemGroupRef} scale={[0.45, 0.02, 0.45]}>
        {cropId === 'corn' && (
          <>
            <mesh position={[0, maxHeight / 2, 0]} castShadow material={foliageMat}>
              <cylinderGeometry args={[0.022, 0.038, maxHeight, 8]} />
            </mesh>
            <group ref={leavesGroupRef}>
              {leaves.map((lf, idx) => (
                <group key={idx} position={[0, lf.y, 0]} rotation={[0, lf.yaw, 0]}>
                  <mesh position={[lf.len * 0.48, 0, 0]} rotation={[0, 0, -0.45]} castShadow material={foliageMat}>
                    <boxGeometry args={[lf.len, 0.014, 0.056]} />
                  </mesh>
                </group>
              ))}
            </group>
            <group ref={fruitGroupRef} position={[0, 0, 0]} scale={0.001}>
              <mesh position={[0.052, maxHeight * 0.56, 0]} rotation={[0, 0, -0.35]} castShadow material={fruitMat}>
                <cylinderGeometry args={[0.024, 0.036, 0.18, 8]} />
              </mesh>
              <mesh position={[0, maxHeight + 0.065, 0]} castShadow material={fruitMat}>
                <coneGeometry args={[0.044, 0.16, 7]} />
              </mesh>
            </group>
          </>
        )}

        {cropId === 'cotton' && (
          <>
            <mesh position={[0, maxHeight * 0.36, 0]} castShadow material={stemWoodMat}>
              <cylinderGeometry args={[0.02, 0.032, maxHeight * 0.72, 7]} />
            </mesh>
            <mesh position={[0, maxHeight * 0.64, 0]} castShadow material={foliageMat}>
              <dodecahedronGeometry args={[0.17, 1]} />
            </mesh>
            <mesh position={[0.08, maxHeight * 0.48, 0.06]} castShadow material={foliageMat}>
              <dodecahedronGeometry args={[0.11, 0]} />
            </mesh>
            <group ref={fruitGroupRef} scale={0.001}>
              {[
                [0.085, maxHeight * 0.82, 0.06],
                [-0.085, maxHeight * 0.72, -0.05],
                [0.02, maxHeight * 0.94, -0.06],
              ].map(([bx, by, bz], bi) => (
                <mesh key={bi} position={[bx, by, bz]} castShadow material={fruitMat}>
                  <icosahedronGeometry args={[0.054, 1]} />
                </mesh>
              ))}
            </group>
          </>
        )}

        {cropId === 'alfalfa' && (
          <>
            {[
              [0, maxHeight * 0.42, 0, 0.18],
              [0.085, maxHeight * 0.33, 0.05, 0.125],
              [-0.085, maxHeight * 0.36, -0.045, 0.13],
            ].map(([lx, ly, lz, r], idx) => (
              <mesh key={idx} position={[lx, ly, lz]} castShadow material={foliageMat}>
                <dodecahedronGeometry args={[r, 1]} />
              </mesh>
            ))}
            <group ref={fruitGroupRef} scale={0.001}>
              <mesh position={[0, maxHeight * 0.78, 0]} castShadow material={fruitMat}>
                <sphereGeometry args={[0.045, 8, 8]} />
              </mesh>
            </group>
          </>
        )}

        {cropId === 'sorghum' && (
          <>
            <mesh position={[0, maxHeight / 2, 0]} castShadow material={foliageMat}>
              <cylinderGeometry args={[0.022, 0.034, maxHeight, 8]} />
            </mesh>
            <group ref={leavesGroupRef}>
              {leaves.map((lf, idx) => (
                <group key={idx} position={[0, lf.y, 0]} rotation={[0, lf.yaw, 0]}>
                  <mesh position={[lf.len * 0.46, 0, 0]} rotation={[0, 0, -0.42]} castShadow material={foliageMat}>
                    <boxGeometry args={[lf.len, 0.014, 0.05]} />
                  </mesh>
                </group>
              ))}
            </group>
            <group ref={fruitGroupRef} scale={0.001}>
              <mesh position={[0, maxHeight + 0.065, 0]} castShadow material={fruitMat}>
                <coneGeometry args={[0.058, 0.17, 7]} />
              </mesh>
            </group>
          </>
        )}

        {cropId === 'rice' && (
          <>
            {[
              [-0.05, -0.025],
              [0.015, 0.04],
              [0.055, -0.015],
              [-0.02, -0.045],
              [0.035, 0.025],
            ].map(([ox, oz], ri) => (
              <mesh key={ri} position={[ox, maxHeight / 2, oz]} castShadow material={foliageMat}>
                <cylinderGeometry args={[0.009, 0.014, maxHeight, 6]} />
              </mesh>
            ))}
            <group ref={fruitGroupRef} scale={0.001}>
              {[
                [-0.05, -0.025],
                [0.015, 0.04],
                [0.055, -0.015],
              ].map(([ox, oz], ri) => (
                <mesh
                  key={ri}
                  position={[ox + 0.02, maxHeight + 0.03, oz]}
                  rotation={[0, 0, -0.45]}
                  castShadow
                  material={fruitMat}
                >
                  <coneGeometry args={[0.022, 0.12, 6]} />
                </mesh>
              ))}
            </group>
          </>
        )}

        {cropId === 'vineyard' && (
          <>
            {/* Trellis post & crossbar */}
            <mesh position={[0, maxHeight * 0.45, 0]} castShadow material={stemWoodMat}>
              <cylinderGeometry args={[0.022, 0.028, maxHeight * 0.9, 6]} />
            </mesh>
            <mesh position={[0, maxHeight * 0.78, 0]} castShadow material={stemWoodMat}>
              <boxGeometry args={[0.03, 0.025, 0.36]} />
            </mesh>
            {/* Leafy climbing vine canopy */}
            <mesh position={[0, maxHeight * 0.82, 0]} castShadow material={foliageMat}>
              <boxGeometry args={[0.24, 0.18, 0.42]} />
            </mesh>
            {/* Hanging grape clusters */}
            <group ref={fruitGroupRef} scale={0.001}>
              {[-0.1, 0.1].map((gz, gi) => (
                <mesh key={gi} position={[0.06, maxHeight * 0.68, gz]} castShadow material={fruitMat}>
                  <coneGeometry args={[0.038, 0.11, 7]} />
                </mesh>
              ))}
            </group>
          </>
        )}

        {cropId === 'orchard' && (
          <>
            <mesh position={[0, maxHeight * 0.32, 0]} castShadow material={stemWoodMat}>
              <cylinderGeometry args={[0.028, 0.042, maxHeight * 0.64, 7]} />
            </mesh>
            <mesh position={[0, maxHeight * 0.68, 0]} castShadow material={foliageMat}>
              <icosahedronGeometry args={[0.24, 1]} />
            </mesh>
            <mesh position={[0.09, maxHeight * 0.6, 0.08]} castShadow material={foliageMat}>
              <icosahedronGeometry args={[0.15, 1]} />
            </mesh>
            <group ref={fruitGroupRef} scale={0.001}>
              {[
                [0.14, maxHeight * 0.68, 0.1],
                [-0.14, maxHeight * 0.64, -0.09],
                [0.02, maxHeight * 0.78, -0.14],
              ].map(([fx, fy, fz], fi) => (
                <mesh key={fi} position={[fx, fy, fz]} castShadow material={fruitMat}>
                  <sphereGeometry args={[0.042, 9, 9]} />
                </mesh>
              ))}
            </group>
          </>
        )}

        {cropId === 'melon' && (
          <>
            {/* Ground creeping broad gourd foliage */}
            {[
              [0, 0.08, 0, 0.22],
              [0.14, 0.07, 0.09, 0.14],
              [-0.13, 0.07, -0.08, 0.14],
            ].map(([mx, my, mz, r], mi) => (
              <mesh key={mi} position={[mx, my, mz]} scale={[1.2, 0.45, 1.2]} castShadow material={foliageMat}>
                <dodecahedronGeometry args={[r, 0]} />
              </mesh>
            ))}
            {/* Ripening striped/golden melons resting on soil */}
            <group ref={fruitGroupRef} scale={0.001}>
              <mesh position={[0.09, 0.09, 0.08]} scale={[1.3, 0.9, 0.95]} castShadow material={fruitMat}>
                <sphereGeometry args={[0.082, 12, 10]} />
              </mesh>
            </group>
          </>
        )}

        {cropId === 'vegetable' && (
          <>
            <mesh position={[0, maxHeight * 0.35, 0]} castShadow material={stemWoodMat}>
              <cylinderGeometry args={[0.014, 0.02, maxHeight * 0.7, 6]} />
            </mesh>
            {[
              [0, maxHeight * 0.5, 0, 0.16],
              [0.07, maxHeight * 0.4, -0.06, 0.11],
            ].map(([vx, vy, vz, r], vi) => (
              <mesh key={vi} position={[vx, vy, vz]} castShadow material={foliageMat}>
                <dodecahedronGeometry args={[r, 1]} />
              </mesh>
            ))}
            <group ref={fruitGroupRef} scale={0.001}>
              {[
                [0.08, maxHeight * 0.56, 0.08],
                [-0.08, maxHeight * 0.48, 0.06],
                [0.02, maxHeight * 0.65, -0.08],
              ].map(([fx, fy, fz], fi) => (
                <mesh key={fi} position={[fx, fy, fz]} castShadow material={fruitMat}>
                  <sphereGeometry args={[0.036, 8, 8]} />
                </mesh>
              ))}
            </group>
          </>
        )}

        {cropId === 'wheat' && (
          <>
            {[
              [-0.045, -0.02],
              [0.0, 0.036],
              [0.045, -0.015],
              [-0.015, -0.04],
            ].map(([ox, oz], wi) => (
              <mesh key={wi} position={[ox, maxHeight / 2, oz]} castShadow material={foliageMat}>
                <cylinderGeometry args={[0.01, 0.015, maxHeight, 6]} />
              </mesh>
            ))}
            <group ref={fruitGroupRef} scale={0.001}>
              {[
                [-0.045, -0.02],
                [0.0, 0.036],
                [0.045, -0.015],
                [-0.015, -0.04],
              ].map(([ox, oz], wi) => (
                <group key={wi} position={[ox, maxHeight + 0.045, oz]}>
                  <mesh castShadow material={fruitMat}>
                    <cylinderGeometry args={[0.02, 0.026, 0.115, 7]} />
                  </mesh>
                  <mesh position={[0, 0.082, 0]} castShadow material={fruitMat}>
                    <coneGeometry args={[0.019, 0.07, 6]} />
                  </mesh>
                </group>
              ))}
            </group>
          </>
        )}
      </group>
    </group>
  );
};

// ============================================================
// Irrigation Droplets + Spray Mist & Fertilizer Motes
// ============================================================
interface ParticleFieldProps {
  active: boolean;
  color: string;
  direction: 'down' | 'up';
  count?: number;
}

const ParticleField: React.FC<ParticleFieldProps> = ({
  active,
  color,
  direction,
  count = 40,
}) => {
  const groupRef = useRef<THREE.Group>(null);
  const seeds = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => {
        const s1 = Math.sin(i * 45.123 + 11.7) * 43758.5453;
        const s2 = Math.sin(i * 91.771 + 3.1) * 43758.5453;
        const f1 = s1 - Math.floor(s1);
        const f2 = s2 - Math.floor(s2);
        return {
          x: (f1 - 0.5) * 4.2,
          z: (f2 - 0.5) * 4.2,
          phase: (i / count) * 2.4,
        };
      }),
    [count]
  );

  useFrame((state) => {
    if (!active || !groupRef.current) return;
    const t = state.clock.elapsedTime;
    groupRef.current.children.forEach((child, idx) => {
      const s = seeds[idx];
      if (!s) return;
      const cycle = ((t * (direction === 'down' ? 2.1 : 0.95) + s.phase) % 2.2) / 2.2;
      child.position.y = direction === 'down' ? 2.5 - cycle * 2.35 : 0.14 + cycle * 1.15;
    });
  });

  if (!active) return null;

  return (
    <group ref={groupRef}>
      {seeds.map((s, idx) => (
        <mesh key={idx} position={[s.x, direction === 'down' ? 1.5 : 0.3, s.z]}>
          {direction === 'down' ? (
            <cylinderGeometry args={[0.01, 0.018, 0.085, 5]} />
          ) : (
            <sphereGeometry args={[0.03, 6, 6]} />
          )}
          <meshBasicMaterial color={color} transparent opacity={0.85} />
        </mesh>
      ))}
    </group>
  );
};

// ============================================================
// Main Exported 3D Diorama Component
// ============================================================
export const FarmScene3D: React.FC<FarmScene3DProps> = ({
  week,
  moisturePct,
  cropId,
  cropStage,
  irrigationAppliedMm,
  fertilizerApplied,
  healthScore,
  regionName,
}) => {
  const {
    language,
    simSession,
    setSimSession,
    setIsSimulating,
    isAutoPlaying,
    setIsAutoPlaying,
    playbackSpeed,
    setPlaybackSpeed,
    replayWeekIndex,
    setReplayWeekIndex,
  } = useGameStore();
  const { t } = useTranslation(language);

  const webglSupported = useMemo(() => isWebGLAvailable(), []);
  const [viewMode, setViewMode] = useState<'3d' | '2d'>(webglSupported ? '3d' : '2d');
  const controlsRef = useRef<OrbitControlsHandle>(null);

  const totalRecordedWeeks = simSession?.weekly_states.length ?? 0;
  const isComplete = totalRecordedWeeks >= 24;

  // Real-time continuous weekly playback & completed-season replay timer
  useEffect(() => {
    if (!isAutoPlaying || !simSession) return;
    const intervalMs = playbackSpeed === 4 ? 500 : playbackSpeed === 2 ? 950 : 1850;

    const timer = window.setInterval(async () => {
      const store = useGameStore.getState();
      const session = store.simSession;
      if (!session || !store.isAutoPlaying) return;

      if (session.weekly_states.length >= 24) {
        // Completed season: smoothly scrub replay index 0..23 -> stop at harvest
        const nextIdx =
          store.replayWeekIndex === null ? 0 : store.replayWeekIndex + 1;
        if (nextIdx >= session.weekly_states.length) {
          store.setIsAutoPlaying(false);
          store.setReplayWeekIndex(null);
        } else {
          store.setReplayWeekIndex(nextIdx);
        }
        return;
      }

      if (store.isSimulating) return;
      store.setIsSimulating(true);
      try {
        const res = await advanceWeek(
          session.session_id,
          store.plannedIrrigateMm,
          store.plannedFertilize
        );
        const latestSession = useGameStore.getState().simSession;
        if (!latestSession) return;
        const updatedStates = [...latestSession.weekly_states, res.week_state];
        setSimSession({
          ...latestSession,
          weekly_states: updatedStates,
          water_used_m3: res.water_used_m3,
          budget_remaining_uzs: res.budget_remaining_uzs,
          current_week: res.current_week,
        });
        if (store.plannedFertilize) {
          store.setPlannedFertilize(false);
        }
        if (updatedStates.length >= 24) {
          store.setIsAutoPlaying(false);
        }
      } catch {
        store.setIsAutoPlaying(false);
      } finally {
        useGameStore.getState().setIsSimulating(false);
      }
    }, intervalMs);

    return () => window.clearInterval(timer);
  }, [isAutoPlaying, playbackSpeed, simSession?.session_id, setSimSession, setIsSimulating]);

  const handleTogglePlay = useCallback(() => {
    if (!simSession) return;
    if (isAutoPlaying) {
      setIsAutoPlaying(false);
      return;
    }
    if (simSession.weekly_states.length >= 24) {
      setReplayWeekIndex(0);
    } else {
      setReplayWeekIndex(null);
    }
    setIsAutoPlaying(true);
  }, [isAutoPlaying, setIsAutoPlaying, setReplayWeekIndex, simSession]);

  const handleResetCamera = useCallback(() => {
    if (controlsRef.current) {
      controlsRef.current.object.position.set(4.8, 3.85, 5.1);
      controlsRef.current.target.set(0, 0.2, 0);
      controlsRef.current.update();
    }
  }, []);

  const effectiveMode = webglSupported ? viewMode : '2d';

  const fallback2D = (
    <FarmCanvas
      moisturePct={moisturePct}
      cropId={cropId}
      cropStage={cropStage}
      irrigationAppliedMm={irrigationAppliedMm}
      fertilizerApplied={fertilizerApplied}
      healthScore={healthScore}
    />
  );

  const speedOptions: PlaybackSpeed[] = [1, 2, 4];

  if (effectiveMode === '2d') {
    return (
      <div className="space-y-2">
        <div className="flex items-center justify-between gap-2">
          {simSession && (
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={handleTogglePlay}
                className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 px-2.5 py-1 text-[11px] font-semibold text-white transition-colors"
              >
                {isAutoPlaying ? <Pause size={12} /> : <Play size={12} />}
                <span>
                  {isAutoPlaying ? t('sim.playback_pause') : t('sim.playback_play')}
                </span>
              </button>
              <div className="flex items-center rounded-lg bg-slate-950/85 border border-emerald-400/20 p-0.5">
                {speedOptions.map((spd) => (
                  <button
                    key={spd}
                    type="button"
                    onClick={() => setPlaybackSpeed(spd)}
                    className={`rounded px-2 py-0.5 text-[10px] font-mono font-semibold ${
                      playbackSpeed === spd
                        ? 'bg-emerald-600 text-white'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {spd}x
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="flex items-center rounded-lg bg-slate-950/85 border border-emerald-400/20 p-0.5 ml-auto">
            <button
              type="button"
              disabled={!webglSupported}
              onClick={() => setViewMode('3d')}
              className="flex items-center gap-1 rounded-md px-2.5 py-1 text-[11px] font-semibold text-slate-400 hover:text-slate-100 disabled:opacity-40"
            >
              <Box size={12} />
              <span>{t('sim.view_3d')}</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('2d')}
              className="flex items-center gap-1 rounded-md px-2.5 py-1 text-[11px] font-semibold bg-emerald-600 text-white"
            >
              <Grid size={12} />
              <span>{t('sim.view_2d')}</span>
            </button>
          </div>
        </div>
        {fallback2D}
      </div>
    );
  }

  return (
    <GlassCard padding="none" className="relative overflow-hidden border-emerald-400/25">
      {/* Studio Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 border-b border-slate-800/80 bg-slate-950/70">
        <div className="flex items-center gap-2 min-w-0">
          <span className="text-sm font-semibold text-slate-100 truncate">
            {t('sim.active_scene_title')}
          </span>
          {regionName && (
            <Badge variant="slate" size="sm">
              {regionName}
            </Badge>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <Badge variant="emerald" size="sm">
            {t('sim.week')} {week} · {translateCropStage(cropStage, t)}
          </Badge>
          {irrigationAppliedMm > 0 && (
            <Badge variant="sky" size="sm" pulse>
              <Droplets size={11} />
              <span>+{irrigationAppliedMm} mm</span>
            </Badge>
          )}
          {fertilizerApplied && (
            <Badge variant="amber" size="sm">
              <Sparkles size={11} />
              <span>NPK+</span>
            </Badge>
          )}

          <button
            type="button"
            onClick={handleResetCamera}
            title={t('map.reset_camera')}
            className="flex items-center gap-1 rounded-lg bg-slate-900 border border-slate-700/70 px-2 py-1 text-[11px] text-slate-300 hover:text-white transition-colors"
          >
            <RotateCcw size={11} />
          </button>

          <div className="flex items-center rounded-lg bg-slate-900 border border-emerald-400/20 p-0.5">
            <button
              type="button"
              onClick={() => setViewMode('3d')}
              className="flex items-center gap-1 rounded-md px-2 py-0.5 text-[11px] font-semibold bg-emerald-600 text-white"
            >
              <Box size={11} />
              <span>3D</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('2d')}
              className="flex items-center gap-1 rounded-md px-2 py-0.5 text-[11px] font-semibold text-slate-400 hover:text-slate-100"
            >
              <Grid size={11} />
              <span>2D</span>
            </button>
          </div>
        </div>
      </div>

      {/* Real-Time Continuous Growth Playback Bar */}
      {simSession && (
        <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2 border-b border-slate-800/60 bg-slate-900/55">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleTogglePlay}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1 text-xs font-semibold transition-all ${
                isAutoPlaying
                  ? 'bg-amber-500/20 text-amber-300 border border-amber-400/40 hover:bg-amber-500/30'
                  : 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-md shadow-emerald-950/60'
              }`}
            >
              {isAutoPlaying ? <Pause size={13} /> : <Play size={13} />}
              <span>
                {isAutoPlaying
                  ? t('sim.playback_pause')
                  : isComplete
                  ? t('sim.replay_mode')
                  : t('sim.playback_play')}
              </span>
            </button>

            <span className="text-[11px] text-slate-400 hidden sm:inline">
              {t('sim.realtime_growth')}
              {replayWeekIndex !== null ? ` · ${t('sim.replay_mode')}` : ''}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-[10px] uppercase tracking-wider text-slate-400">
              {t('sim.playback_speed')}:
            </span>
            <div className="flex items-center rounded-lg bg-slate-950/85 border border-slate-700/60 p-0.5">
              {speedOptions.map((spd) => (
                <button
                  key={spd}
                  type="button"
                  onClick={() => setPlaybackSpeed(spd)}
                  className={`rounded-md px-2.5 py-0.5 text-[11px] font-mono font-semibold transition-colors ${
                    playbackSpeed === spd
                      ? 'bg-emerald-600 text-white shadow-sm'
                      : 'text-slate-400 hover:text-slate-100'
                  }`}
                >
                  {spd}x
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 3D Viewport */}
      <div className="relative h-[430px] xl:h-[520px] w-full">
        <CanvasErrorBoundary fallback={fallback2D}>
          <Canvas
            shadows
            dpr={[1, 2]}
            camera={{ position: [4.8, 3.85, 5.1], fov: 42, near: 0.1, far: 50 }}
            gl={{ antialias: true, powerPreference: 'high-performance' }}
          >
            <color attach="background" args={['#040a12']} />
            <fog attach="fog" args={['#040a12', 12, 24]} />

            <Environment resolution={128}>
              <Lightformer
                form="rect"
                intensity={2.2}
                color="#fef3c7"
                position={[6, 10, 5]}
                scale={[8, 5, 1]}
                target={[0, 0, 0]}
              />
              <Lightformer
                form="rect"
                intensity={1.1}
                color="#7dd3fc"
                position={[-6, 7, -5]}
                scale={[10, 4, 1]}
                target={[0, 0, 0]}
              />
              <Lightformer
                form="circle"
                intensity={0.7}
                color="#bbf7d0"
                position={[0, 9, 0]}
                rotation={[Math.PI / 2, 0, 0]}
                scale={7}
              />
            </Environment>

            <hemisphereLight args={['#d1fae5', '#1e293b', 0.78]} />
            <directionalLight
              position={[5.5, 9.0, 5.0]}
              intensity={1.6}
              color="#fef3c7"
              castShadow
              shadow-mapSize={[2048, 2048]}
              shadow-bias={-0.0002}
              shadow-camera-near={1}
              shadow-camera-far={22}
              shadow-camera-left={-5}
              shadow-camera-right={5}
              shadow-camera-top={5}
              shadow-camera-bottom={-5}
            />
            <pointLight position={[-4.5, 3.0, -3.5]} intensity={0.44} color="#38bdf8" />
            <pointLight position={[8, 6, 2]} intensity={0.34} color="#fbbf24" />

            {/* Studio Ground Plane */}
            <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.03, 0]} receiveShadow>
              <planeGeometry args={[28, 28]} />
              <meshStandardMaterial color="#040912" roughness={0.95} />
            </mesh>
            <gridHelper args={[16, 20, '#16352e', '#0c1a24']} position={[0, -1.02, 0]} />

            <ContactShadows
              position={[0, -1.01, 0]}
              opacity={0.5}
              scale={10}
              blur={2}
              far={3}
            />

            <TerrainBlock
              moisturePct={moisturePct}
              irrigationAppliedMm={irrigationAppliedMm}
            />

            {/* 30 Continuous Lerping Crop Plants across 6 furrowed rows */}
            <group>
              {PLANT_SLOTS.map((slot) => (
                <CropPlantRig
                  key={slot.id}
                  slot={slot}
                  cropId={cropId}
                  stage={cropStage}
                  week={week}
                  moisturePct={moisturePct}
                  healthScore={healthScore}
                  fertilizerApplied={fertilizerApplied}
                />
              ))}
            </group>

            {/* Falling Irrigation Water Droplets & NPK Rising Fertilizer Motes */}
            <ParticleField
              active={irrigationAppliedMm > 0}
              color="#38bdf8"
              direction="down"
              count={42}
            />
            <ParticleField
              active={fertilizerApplied}
              color="#fbbf24"
              direction="up"
              count={24}
            />

            <OrbitControls
              ref={controlsRef}
              enableDamping
              dampingFactor={0.08}
              maxPolarAngle={Math.PI / 2.15}
              minPolarAngle={0.25}
              minDistance={4.2}
              maxDistance={12.0}
              target={[0, 0.2, 0]}
            />
          </Canvas>
        </CanvasErrorBoundary>

        {/* Bottom HUD telemetry overlay */}
        <div className="pointer-events-none absolute bottom-3 left-3 right-3 flex flex-wrap items-end justify-between gap-2">
          <div className="rounded-xl bg-slate-950/85 backdrop-blur-md border border-emerald-400/25 px-3 py-2 space-y-1 shadow-lg">
            <div className="flex items-center gap-2 text-xs">
              <Droplets
                size={13}
                className={moisturePct < 28 ? 'text-red-400' : 'text-sky-400'}
              />
              <span className="text-slate-300">{t('sim.subsurface_water')}:</span>
              <span
                className={`font-mono font-bold tabular-nums ${
                  moisturePct < 28
                    ? 'text-red-400'
                    : moisturePct < 42
                    ? 'text-amber-400'
                    : 'text-emerald-400'
                }`}
              >
                {moisturePct.toFixed(1)}%
              </span>
            </div>
            {moisturePct < 28 && (
              <p className="flex items-center gap-1 text-[10px] text-red-400 font-medium">
                <AlertTriangle size={11} />
                <span>{t('sim.drought_threshold')}</span>
              </p>
            )}
          </div>

          <div className="rounded-xl bg-slate-950/85 backdrop-blur-md border border-emerald-400/25 px-3 py-2 flex items-center gap-3 text-xs shadow-lg tabular-nums">
            <span className="text-slate-400">
              {t('sim.health')}:{' '}
              <strong
                className={
                  healthScore >= 70
                    ? 'text-emerald-400'
                    : healthScore >= 45
                    ? 'text-amber-400'
                    : 'text-red-400'
                }
              >
                {healthScore.toFixed(0)}/100
              </strong>
            </span>
            <span className="hidden sm:inline text-slate-500">·</span>
            <span className="hidden sm:inline text-[11px] text-slate-400">
              {t('sim.orbit_hint')}
            </span>
          </div>
        </div>
      </div>
    </GlassCard>
  );
};
