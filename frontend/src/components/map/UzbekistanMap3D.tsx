// ============================================================
// components/map/UzbekistanMap3D.tsx
// Flagship 3D Extruded Uzbekistan Choropleth Map (R3F + Drei)
// with Region-Conforming Animated GLSL Rivers & Canals,
// Interactive Telemetry Tooltips (UZ/RU/EN), and 2D SVG Fallback.
// ============================================================
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, ThreeEvent } from '@react-three/fiber';
import {
  ContactShadows,
  Environment,
  Lightformer,
  OrbitControls,
} from '@react-three/drei';
import * as THREE from 'three';
import { AlertCircle, Box, Layers, RotateCcw, Waves } from 'lucide-react';
import {
  UZBEKISTAN_REGIONS_GEO,
  UZBEKISTAN_RIVERS,
  buildConformingRiverPoints,
  getRegionExtrusionHeight,
  getRegionLayerColor,
  projectToMapPlane,
  projectToMapXZ,
  projectToSvgBox,
  type RegionGeoSpec,
  type RiverSpec,
} from '../../data/uzbekistanRegionsGeo';
import { getDistrictName, getDistrictsByRegion } from '../../data/districtsMeta';
import { useGameStore } from '../../stores/useGameStore';
import { getRegionName, translateGrazingStatus, useTranslation } from '../../i18n';
import { isWebGLAvailable } from '../../utils/webgl';
import { CanvasErrorBoundary } from '../ui/CanvasErrorBoundary';
import type { District, Language, Region, SatelliteLayer } from '../../types';

type HoverState =
  | { kind: 'region'; region: Region; x: number; y: number }
  | { kind: 'river'; river: RiverSpec; x: number; y: number }
  | { kind: 'district'; district: District; x: number; y: number };

interface RegionMeshProps {
  spec: RegionGeoSpec;
  region: Region;
  layer: SatelliteLayer;
  isSelected: boolean;
  isHovered: boolean;
  onSelect: (region: Region) => void;
  onHoverRegion: (region: Region | null, clientX?: number, clientY?: number) => void;
}

const RegionExtrudedMesh: React.FC<RegionMeshProps> = ({
  spec,
  region,
  layer,
  isSelected,
  isHovered,
  onSelect,
  onHoverRegion,
}) => {
  const groupRef = useRef<THREE.Group>(null);
  const meshRef = useRef<THREE.Mesh>(null);
  const borderRef = useRef<THREE.LineLoop>(null);

  const { extrudeGeo, borderGeo } = useMemo(() => {
    const shape = new THREE.Shape();
    spec.polygon.forEach(([lon, lat], idx) => {
      const [px, py] = projectToMapPlane(lon, lat);
      if (idx === 0) shape.moveTo(px, py);
      else shape.lineTo(px, py);
    });

    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: 1,
      bevelEnabled: true,
      bevelThickness: 0.022,
      bevelSize: 0.016,
      bevelSegments: 3,
      curveSegments: 1,
    });

    const outlinePoints = spec.polygon.map(([lon, lat]) => {
      const [px, py] = projectToMapPlane(lon, lat);
      return new THREE.Vector3(px, py, 0);
    });
    const lineGeo = new THREE.BufferGeometry().setFromPoints(outlinePoints);

    return { extrudeGeo: geo, borderGeo: lineGeo };
  }, [spec]);

  useEffect(() => {
    return () => {
      extrudeGeo.dispose();
      borderGeo.dispose();
    };
  }, [extrudeGeo, borderGeo]);

  const baseColor = getRegionLayerColor(region, layer);
  const baseHeight = getRegionExtrusionHeight(region, layer);
  const targetHeight = baseHeight + (isSelected ? 0.24 : isHovered ? 0.12 : 0);
  const targetLiftY = isSelected ? 0.12 : isHovered ? 0.06 : 0;

  useFrame((_, delta) => {
    const k = Math.min(1, delta * 9);
    if (meshRef.current) {
      meshRef.current.scale.z = THREE.MathUtils.lerp(meshRef.current.scale.z, targetHeight, k);
    }
    if (groupRef.current) {
      groupRef.current.position.y = THREE.MathUtils.lerp(
        groupRef.current.position.y,
        targetLiftY,
        k
      );
    }
    if (borderRef.current && meshRef.current) {
      borderRef.current.position.y = meshRef.current.scale.z + 0.026;
    }
  });

  const handlePointerOver = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    document.body.style.cursor = 'pointer';
    onHoverRegion(region, e.nativeEvent.clientX, e.nativeEvent.clientY);
  };

  const handlePointerMove = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    onHoverRegion(region, e.nativeEvent.clientX, e.nativeEvent.clientY);
  };

  const handlePointerOut = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    document.body.style.cursor = 'auto';
    onHoverRegion(null);
  };

  const handleClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    onSelect(region);
  };

  return (
    <group ref={groupRef}>
      <mesh
        ref={meshRef}
        geometry={extrudeGeo}
        rotation={[-Math.PI / 2, 0, 0]}
        scale={[1, 1, baseHeight]}
        castShadow
        receiveShadow
        onPointerOver={handlePointerOver}
        onPointerMove={handlePointerMove}
        onPointerOut={handlePointerOut}
        onClick={handleClick}
      >
        <meshStandardMaterial
          color={baseColor}
          roughness={isSelected ? 0.34 : isHovered ? 0.48 : 0.68}
          metalness={isSelected ? 0.2 : isHovered ? 0.12 : 0.08}
          emissive={isSelected ? baseColor : isHovered ? '#a7f3d0' : '#000000'}
          emissiveIntensity={isSelected ? 0.3 : isHovered ? 0.12 : 0}
        />
      </mesh>

      <lineLoop
        ref={borderRef}
        geometry={borderGeo}
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, baseHeight + 0.026, 0]}
      >
        <lineBasicMaterial
          color={isSelected ? '#ecfdf5' : isHovered ? '#ffffff' : '#0f172a'}
          transparent
          opacity={isSelected ? 0.96 : isHovered ? 0.88 : 0.6}
        />
      </lineLoop>
    </group>
  );
};

// ============================================================
// GLSL Animated River & Canal 3D Water Ribbon
// ============================================================
const RIVER_VERTEX_SHADER = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vNormalDir;
  void main() {
    vUv = uv;
    vNormalDir = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const RIVER_FRAGMENT_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uSpeed;
  uniform float uHovered;
  uniform float uIsCanal;
  uniform vec3 uBaseColor;
  uniform vec3 uHighlightColor;
  varying vec2 vUv;
  varying vec3 vNormalDir;

  void main() {
    float waveDensity = mix(8.0, 14.0, uIsCanal);
    float flowPhase = fract(vUv.x * waveDensity - uTime * uSpeed * 0.55);
    float pulseWave = smoothstep(0.0, 0.22, flowPhase) * (1.0 - smoothstep(0.22, 0.68, flowPhase));
    float ripple = 0.5 + 0.5 * sin(vUv.x * 38.0 - uTime * uSpeed * 3.4 + vUv.y * 6.28318);
    float fresnel = pow(1.0 - abs(dot(normalize(vNormalDir), vec3(0.0, 0.0, 1.0))), 1.6);

    float mixFactor = clamp(pulseWave * 0.82 + ripple * 0.2 + fresnel * 0.35 + uHovered * 0.45, 0.0, 1.0);
    vec3 color = mix(uBaseColor, uHighlightColor, mixFactor);
    float boost = 1.08 + pulseWave * 0.42 + uHovered * 0.4;
    float alpha = mix(0.86, 1.0, pulseWave * 0.5 + uHovered * 0.4);
    gl_FragColor = vec4(color * boost, alpha);
  }
`;

interface RiverRibbon3DProps {
  river: RiverSpec;
  regionsMap: Map<string, Region>;
  activeLayer: SatelliteLayer;
  selectedRegionId: string | undefined;
  isHovered: boolean;
  onHoverRiver: (river: RiverSpec | null, clientX?: number, clientY?: number) => void;
}

const RiverRibbon3D: React.FC<RiverRibbon3DProps> = ({
  river,
  regionsMap,
  activeLayer,
  selectedRegionId,
  isHovered,
  onHoverRiver,
}) => {
  const tracersRef = useRef<THREE.Group>(null);
  const dropletGeo = useMemo(() => new THREE.SphereGeometry(river.width * 1.45, 10, 10), [river.width]);

  const { curve, tubeGeo, haloGeo, shaderMat } = useMemo(() => {
    const pts3D = buildConformingRiverPoints(river, regionsMap, activeLayer, selectedRegionId);
    const vecPts = pts3D.map(([x, y, z]) => new THREE.Vector3(x, y, z));
    const catmull = new THREE.CatmullRomCurve3(vecPts, false, 'catmullrom', 0.45);
    const tGeo = new THREE.TubeGeometry(catmull, 84, river.width, 8, false);
    const hGeo = new THREE.TubeGeometry(catmull, 64, river.width * 1.85, 8, false);

    const mat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uSpeed: { value: river.pulseSpeed },
        uHovered: { value: 0 },
        uIsCanal: { value: river.type === 'canal' ? 1.0 : 0.0 },
        uBaseColor: { value: new THREE.Color(river.color) },
        uHighlightColor: {
          value: new THREE.Color(river.type === 'canal' ? '#a5f3fc' : '#e0f2fe'),
        },
      },
      vertexShader: RIVER_VERTEX_SHADER,
      fragmentShader: RIVER_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
    });

    return { curve: catmull, tubeGeo: tGeo, haloGeo: hGeo, shaderMat: mat };
  }, [river, regionsMap, activeLayer, selectedRegionId]);

  useEffect(() => {
    return () => {
      tubeGeo.dispose();
      haloGeo.dispose();
      shaderMat.dispose();
    };
  }, [tubeGeo, haloGeo, shaderMat]);

  useEffect(() => {
    return () => {
      dropletGeo.dispose();
    };
  }, [dropletGeo]);

  useFrame((state, delta) => {
    shaderMat.uniforms.uTime.value += delta;
    shaderMat.uniforms.uHovered.value = THREE.MathUtils.lerp(
      shaderMat.uniforms.uHovered.value,
      isHovered ? 1.0 : 0.0,
      Math.min(1, delta * 10)
    );

    if (tracersRef.current) {
      const t = state.clock.elapsedTime;
      const children = tracersRef.current.children;
      for (let i = 0; i < children.length; i++) {
        const offset = i / children.length;
        const progress = (t * river.pulseSpeed * 0.095 + offset) % 1;
        const pos = curve.getPointAt(progress);
        children[i].position.set(pos.x, pos.y + 0.015, pos.z);
      }
    }
  });

  const beadCount = river.id === 'amudaryo' || river.id === 'sirdaryo' ? 4 : 2;

  return (
    <group>
      {/* Translucent aqua glow halo along river path */}
      <mesh geometry={haloGeo} renderOrder={2}>
        <meshBasicMaterial
          color={river.type === 'canal' ? '#67e8f9' : '#0ea5e9'}
          transparent
          opacity={isHovered ? 0.36 : 0.18}
          depthWrite={false}
        />
      </mesh>

      {/* Main animated GLSL water ribbon */}
      <mesh
        geometry={tubeGeo}
        material={shaderMat}
        renderOrder={3}
        onPointerOver={(e) => {
          e.stopPropagation();
          document.body.style.cursor = 'pointer';
          onHoverRiver(river, e.nativeEvent.clientX, e.nativeEvent.clientY);
        }}
        onPointerMove={(e) => {
          e.stopPropagation();
          onHoverRiver(river, e.nativeEvent.clientX, e.nativeEvent.clientY);
        }}
        onPointerOut={(e) => {
          e.stopPropagation();
          document.body.style.cursor = 'auto';
          onHoverRiver(null);
        }}
      />

      {/* Downstream flowing pulse beads showing real flow direction */}
      <group ref={tracersRef}>
        {Array.from({ length: beadCount }, (_, idx) => (
          <mesh key={idx} geometry={dropletGeo} renderOrder={4}>
            <meshBasicMaterial color="#e0f2fe" transparent opacity={0.92} />
          </mesh>
        ))}
      </group>
    </group>
  );
};

// Aral Sea Delta Shimmer Pool at northern Karakalpakstan terminus
const AralDeltaShimmer: React.FC = () => {
  const matRef = useRef<THREE.MeshStandardMaterial>(null);
  const [x, z] = useMemo(() => projectToMapXZ(58.85, 44.85), []);

  useFrame((state) => {
    if (matRef.current) {
      matRef.current.emissiveIntensity = 0.4 + Math.sin(state.clock.elapsedTime * 1.8) * 0.14;
    }
  });

  return (
    <mesh position={[x, 0.56, z]} rotation={[-Math.PI / 2, 0, -0.3]}>
      <circleGeometry args={[0.42, 24]} />
      <meshStandardMaterial
        ref={matRef}
        color="#0ea5e9"
        emissive="#0284c7"
        emissiveIntensity={0.45}
        transparent
        opacity={0.48}
        roughness={0.12}
        metalness={0.25}
      />
    </mesh>
  );
};

interface DistrictBeaconProps {
  district: District;
  baseY: number;
  isSelected: boolean;
  isHovered: boolean;
  onSelect: (district: District) => void;
  onHoverDistrict: (district: District | null, clientX?: number, clientY?: number) => void;
}

const DistrictBeacon3D: React.FC<DistrictBeaconProps> = ({
  district,
  baseY,
  isSelected,
  isHovered,
  onSelect,
  onHoverDistrict,
}) => {
  const ringRef = useRef<THREE.Mesh>(null);
  const sphereRef = useRef<THREE.Mesh>(null);
  const [x, z] = useMemo(() => projectToMapXZ(district.lng, district.lat), [district]);

  const pinColor =
    district.soil_moisture_pct >= 42
      ? '#34d399'
      : district.soil_moisture_pct >= 32
      ? '#fbbf24'
      : '#f87171';

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (ringRef.current) {
      const targetS = isSelected ? 1.35 + Math.sin(t * 4.2) * 0.22 : isHovered ? 1.15 : 0.78;
      ringRef.current.scale.setScalar(
        THREE.MathUtils.lerp(ringRef.current.scale.x, targetS, Math.min(1, delta * 10))
      );
    }
    if (sphereRef.current) {
      sphereRef.current.position.y =
        baseY + (isSelected ? 0.14 + Math.sin(t * 3.5) * 0.025 : isHovered ? 0.1 : 0.06);
    }
  });

  return (
    <group>
      {/* Stem pin */}
      <mesh position={[x, baseY + 0.025, z]}>
        <cylinderGeometry args={[0.012, 0.012, 0.09, 6]} />
        <meshBasicMaterial color={isSelected ? '#e0f2fe' : pinColor} />
      </mesh>
      {/* Ground ring */}
      <mesh ref={ringRef} position={[x, baseY - 0.005, z]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.055, 0.088, 20]} />
        <meshBasicMaterial
          color={isSelected ? '#38bdf8' : pinColor}
          transparent
          opacity={isSelected ? 0.95 : isHovered ? 0.8 : 0.45}
          side={THREE.DoubleSide}
        />
      </mesh>
      {/* Interactive glowing district orb */}
      <mesh
        ref={sphereRef}
        position={[x, baseY + 0.06, z]}
        onPointerOver={(e) => {
          e.stopPropagation();
          document.body.style.cursor = 'pointer';
          onHoverDistrict(district, e.nativeEvent.clientX, e.nativeEvent.clientY);
        }}
        onPointerMove={(e) => {
          e.stopPropagation();
          onHoverDistrict(district, e.nativeEvent.clientX, e.nativeEvent.clientY);
        }}
        onPointerOut={(e) => {
          e.stopPropagation();
          document.body.style.cursor = 'auto';
          onHoverDistrict(null);
        }}
        onClick={(e) => {
          e.stopPropagation();
          onSelect(district);
        }}
      >
        <sphereGeometry args={[isSelected ? 0.062 : 0.044, 14, 14]} />
        <meshStandardMaterial
          color={isSelected ? '#38bdf8' : pinColor}
          emissive={isSelected ? '#0ea5e9' : pinColor}
          emissiveIntensity={isSelected ? 0.95 : isHovered ? 0.65 : 0.35}
          roughness={0.2}
          metalness={0.15}
        />
      </mesh>
    </group>
  );
};

type OrbitControlsHandle = React.ComponentRef<typeof OrbitControls>;

interface MapSceneProps {
  regionsMap: Map<string, Region>;
  activeLayer: SatelliteLayer;
  showRivers: boolean;
  selectedRegionId: string | undefined;
  activeDistricts: ReadonlyArray<District>;
  selectedDistrictId: string | undefined;
  hoveredRegionId: string | undefined;
  hoveredRiverId: string | undefined;
  hoveredDistrictId: string | undefined;
  onSelect: (region: Region) => void;
  onSelectDistrict: (district: District) => void;
  onHoverRegion: (region: Region | null, clientX?: number, clientY?: number) => void;
  onHoverRiver: (river: RiverSpec | null, clientX?: number, clientY?: number) => void;
  onHoverDistrict: (district: District | null, clientX?: number, clientY?: number) => void;
  controlsRef: React.RefObject<OrbitControlsHandle>;
}

const MapScene: React.FC<MapSceneProps> = ({
  regionsMap,
  activeLayer,
  showRivers,
  selectedRegionId,
  activeDistricts,
  selectedDistrictId,
  hoveredRegionId,
  hoveredRiverId,
  hoveredDistrictId,
  onSelect,
  onSelectDistrict,
  onHoverRegion,
  onHoverRiver,
  onHoverDistrict,
  controlsRef,
}) => {
  const selectedRegionObj = selectedRegionId ? regionsMap.get(selectedRegionId) : undefined;
  const beaconBaseY = selectedRegionObj
    ? getRegionExtrusionHeight(selectedRegionObj, activeLayer) + 0.14
    : 0.65;
  return (
    <>
      <color attach="background" args={['#040a12']} />
      <fog attach="fog" args={['#040a12', 16, 32]} />

      {/* Offline Procedural IBL Environment */}
      <Environment resolution={128}>
        <Lightformer
          form="rect"
          intensity={2.3}
          color="#fef3c7"
          position={[8, 12, 6]}
          scale={[10, 6, 1]}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="rect"
          intensity={1.2}
          color="#38bdf8"
          position={[-8, 6, -6]}
          scale={[12, 5, 1]}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="ring"
          intensity={0.8}
          color="#10b981"
          position={[0, 10, 0]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={8}
        />
      </Environment>

      <ambientLight intensity={0.38} />
      <hemisphereLight args={['#bbf7d0', '#0f172a', 0.72]} />
      <directionalLight
        position={[7, 13, 8]}
        intensity={1.55}
        color="#fef3c7"
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-bias={-0.0003}
        shadow-camera-near={1}
        shadow-camera-far={32}
        shadow-camera-left={-10}
        shadow-camera-right={10}
        shadow-camera-top={10}
        shadow-camera-bottom={-10}
      />
      <pointLight position={[-7, 5, -5]} intensity={0.4} color="#38bdf8" />
      <pointLight position={[0, 2, -8]} intensity={0.25} color="#fbbf24" />

      {/* Ground coordinate grid */}
      <gridHelper args={[18, 24, '#134e4a', '#0c1c26']} position={[0, -0.02, 0]} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.03, 0]} receiveShadow>
        <planeGeometry args={[26, 26]} />
        <meshStandardMaterial color="#040911" roughness={0.95} metalness={0.05} />
      </mesh>

      <ContactShadows
        position={[0, -0.01, 0]}
        opacity={0.48}
        scale={16}
        blur={2.2}
        far={3}
      />

      {/* 13 Extruded Administrative Regions (12 Oblasts + Karakalpakstan) */}
      <group position={[0, 0, 0.1]}>
        {UZBEKISTAN_REGIONS_GEO.map((spec) => {
          const region = regionsMap.get(spec.region_id);
          if (!region) return null;
          return (
            <RegionExtrudedMesh
              key={spec.region_id}
              spec={spec}
              region={region}
              layer={activeLayer}
              isSelected={selectedRegionId === spec.region_id}
              isHovered={hoveredRegionId === spec.region_id}
              onSelect={onSelect}
              onHoverRegion={onHoverRegion}
            />
          );
        })}
      </group>

      {/* Factually Accurate Terrain-Conforming 3D Rivers & Canals */}
      {showRivers && regionsMap.size > 0 && (
        <group>
          <AralDeltaShimmer />
          {UZBEKISTAN_RIVERS.map((river) => (
            <RiverRibbon3D
              key={river.id}
              river={river}
              regionsMap={regionsMap}
              activeLayer={activeLayer}
              selectedRegionId={selectedRegionId}
              isHovered={hoveredRiverId === river.id}
              onHoverRiver={onHoverRiver}
            />
          ))}
        </group>
      )}

      {/* Interactive 3D District Waypoint Beacons inside Selected Region */}
      {selectedRegionId && activeDistricts.length > 0 && (
        <group>
          {activeDistricts.map((dist) => (
            <DistrictBeacon3D
              key={dist.id}
              district={dist}
              baseY={beaconBaseY}
              isSelected={selectedDistrictId === dist.id}
              isHovered={hoveredDistrictId === dist.id}
              onSelect={onSelectDistrict}
              onHoverDistrict={onHoverDistrict}
            />
          ))}
        </group>
      )}

      <OrbitControls
        ref={controlsRef}
        enableDamping
        dampingFactor={0.08}
        maxPolarAngle={Math.PI / 2.2}
        minPolarAngle={0.2}
        minDistance={5.0}
        maxDistance={17.5}
        target={[0.1, 0.25, 0]}
      />
    </>
  );
};

interface Map2DFallbackProps {
  regionsMap: Map<string, Region>;
  activeLayer: SatelliteLayer;
  showRivers: boolean;
  selectedRegionId: string | undefined;
  activeDistricts: ReadonlyArray<District>;
  selectedDistrictId: string | undefined;
  hoveredRegionId: string | undefined;
  hoveredRiverId: string | undefined;
  hoveredDistrictId: string | undefined;
  language: Language;
  onSelect: (region: Region) => void;
  onSelectDistrict: (district: District) => void;
  onHoverRegion: (region: Region | null, clientX?: number, clientY?: number) => void;
  onHoverRiver: (river: RiverSpec | null, clientX?: number, clientY?: number) => void;
  onHoverDistrict: (district: District | null, clientX?: number, clientY?: number) => void;
}

const Map2DFallback: React.FC<Map2DFallbackProps> = ({
  regionsMap,
  activeLayer,
  showRivers,
  selectedRegionId,
  activeDistricts,
  selectedDistrictId,
  hoveredRegionId,
  hoveredRiverId,
  hoveredDistrictId,
  language,
  onSelect,
  onSelectDistrict,
  onHoverRegion,
  onHoverRiver,
  onHoverDistrict,
}) => {
  return (
    <div className="h-full w-full flex items-center justify-center bg-slate-950/90 p-2 select-none">
      <svg
        viewBox="0 0 800 520"
        className="w-full h-full max-h-[540px]"
        role="img"
        aria-label="Uzbekistan regional moisture and hydrography map"
      >
        <defs>
          <radialGradient id="mapBgGrad" cx="50%" cy="50%" r="70%">
            <stop offset="0%" stopColor="#0f2933" stopOpacity="0.48" />
            <stop offset="100%" stopColor="#020617" stopOpacity="0.1" />
          </radialGradient>
          <filter id="riverGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="2.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <rect x="0" y="0" width="800" height="520" fill="url(#mapBgGrad)" rx="12" />

        {UZBEKISTAN_REGIONS_GEO.map((spec) => {
          const region = regionsMap.get(spec.region_id);
          if (!region) return null;

          const points = spec.polygon
            .map(([lon, lat]) => projectToSvgBox(lon, lat).join(','))
            .join(' ');
          const [cx, cy] = projectToSvgBox(spec.centroid[0], spec.centroid[1]);
          const fill = getRegionLayerColor(region, activeLayer);
          const isSelected = selectedRegionId === spec.region_id;
          const isHovered = hoveredRegionId === spec.region_id;

          return (
            <g
              key={spec.region_id}
              className="cursor-pointer transition-opacity"
              onClick={() => onSelect(region)}
              onMouseEnter={(e) => onHoverRegion(region, e.clientX, e.clientY)}
              onMouseMove={(e) => onHoverRegion(region, e.clientX, e.clientY)}
              onMouseLeave={() => onHoverRegion(null)}
            >
              <polygon
                points={points}
                fill={fill}
                fillOpacity={isSelected ? 0.92 : isHovered ? 0.88 : 0.72}
                stroke={isSelected ? '#ecfdf5' : isHovered ? '#f8fafc' : '#0f172a'}
                strokeWidth={isSelected ? 2.6 : isHovered ? 2.0 : 1.2}
              />
              <text
                x={cx}
                y={cy}
                textAnchor="middle"
                dominantBaseline="middle"
                fill="#f8fafc"
                fontSize={
                  spec.region_id === 'qoraqalpogiston' || spec.region_id === 'navoiy' ? 12 : 9.5
                }
                fontWeight={isSelected ? 700 : 500}
                style={{ pointerEvents: 'none', textShadow: '0 1px 3px rgba(0,0,0,0.9)' }}
              >
                {spec.names[language]}
              </text>
            </g>
          );
        })}

        {/* Animated 2D SVG Hydrography Layer */}
        {showRivers &&
          UZBEKISTAN_RIVERS.map((river) => {
            const pathData = river.points
              .map(([lon, lat], i) => {
                const [sx, sy] = projectToSvgBox(lon, lat);
                return `${i === 0 ? 'M' : 'L'} ${sx.toFixed(1)} ${sy.toFixed(1)}`;
              })
              .join(' ');
            const isRiverHovered = hoveredRiverId === river.id;
            const strokeW = Math.max(2, river.width * 72);

            return (
              <g
                key={river.id}
                className="cursor-pointer"
                onMouseEnter={(e) => onHoverRiver(river, e.clientX, e.clientY)}
                onMouseMove={(e) => onHoverRiver(river, e.clientX, e.clientY)}
                onMouseLeave={() => onHoverRiver(null)}
              >
                <path
                  d={pathData}
                  fill="none"
                  stroke={river.color}
                  strokeWidth={strokeW * 2.2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeOpacity={isRiverHovered ? 0.45 : 0.22}
                  filter="url(#riverGlow)"
                />
                <path
                  d={pathData}
                  fill="none"
                  stroke={isRiverHovered ? '#e0f2fe' : river.color}
                  strokeWidth={strokeW}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeDasharray={river.type === 'canal' ? '6 4' : '12 5'}
                  className="river-flow-svg"
                />
              </g>
            );
          })}

        {/* 2D Interactive District Markers inside Selected Region */}
        {activeDistricts.map((dist) => {
          const [dx, dy] = projectToSvgBox(dist.lng, dist.lat);
          const isDistSelected = selectedDistrictId === dist.id;
          const isDistHovered = hoveredDistrictId === dist.id;
          const fillCol =
            dist.soil_moisture_pct >= 42
              ? '#34d399'
              : dist.soil_moisture_pct >= 32
              ? '#fbbf24'
              : '#f87171';
          return (
            <g
              key={dist.id}
              className="cursor-pointer"
              onClick={(e) => {
                e.stopPropagation();
                onSelectDistrict(dist);
              }}
              onMouseEnter={(e) => onHoverDistrict(dist, e.clientX, e.clientY)}
              onMouseMove={(e) => onHoverDistrict(dist, e.clientX, e.clientY)}
              onMouseLeave={() => onHoverDistrict(null)}
            >
              {isDistSelected && (
                <circle
                  cx={dx}
                  cy={dy}
                  r={10}
                  fill="none"
                  stroke="#38bdf8"
                  strokeWidth={1.6}
                  strokeOpacity={0.85}
                />
              )}
              <circle
                cx={dx}
                cy={dy}
                r={isDistSelected ? 5.5 : isDistHovered ? 5 : 3.8}
                fill={isDistSelected ? '#38bdf8' : fillCol}
                stroke="#020617"
                strokeWidth={1.4}
              />
            </g>
          );
        })}
      </svg>
    </div>
  );
};

export interface UzbekistanMap3DProps {
  onRegionSelect?: (region: Region) => void;
  onDistrictSelect?: (district: District) => void;
  showDistrictPins?: boolean;
}

export const UzbekistanMap3D: React.FC<UzbekistanMap3DProps> = ({
  onRegionSelect,
  onDistrictSelect,
  showDistrictPins = true,
}) => {
  const {
    language,
    regions,
    selectedRegion,
    setSelectedRegion,
    selectedDistrict,
    setSelectedDistrict,
    activeLayer,
    showRivers,
    setShowRivers,
  } = useGameStore();
  const { t } = useTranslation(language);

  const webglSupported = useMemo(() => isWebGLAvailable(), []);
  const [viewMode, setViewMode] = useState<'3d' | '2d'>(webglSupported ? '3d' : '2d');
  const [hoverState, setHoverState] = useState<HoverState | null>(null);

  const containerRef = useRef<HTMLDivElement>(null);
  const controlsRef = useRef<OrbitControlsHandle>(null);

  const regionsMap = useMemo(() => {
    const map = new Map<string, Region>();
    regions.forEach((r) => map.set(r.region_id, r));
    return map;
  }, [regions]);

  const computeCoords = useCallback((clientX?: number, clientY?: number) => {
    const rect = containerRef.current?.getBoundingClientRect();
    const x = rect && clientX !== undefined ? clientX - rect.left : 160;
    const y = rect && clientY !== undefined ? clientY - rect.top : 120;
    return { x, y };
  }, []);

  const handleHoverRegion = useCallback(
    (region: Region | null, clientX?: number, clientY?: number) => {
      if (!region) {
        setHoverState((prev) => (prev?.kind === 'region' ? null : prev));
        return;
      }
      const { x, y } = computeCoords(clientX, clientY);
      setHoverState({ kind: 'region', region, x, y });
    },
    [computeCoords]
  );

  const handleHoverRiver = useCallback(
    (river: RiverSpec | null, clientX?: number, clientY?: number) => {
      if (!river) {
        setHoverState((prev) => (prev?.kind === 'river' ? null : prev));
        return;
      }
      const { x, y } = computeCoords(clientX, clientY);
      setHoverState({ kind: 'river', river, x, y });
    },
    [computeCoords]
  );

  const handleHoverDistrict = useCallback(
    (district: District | null, clientX?: number, clientY?: number) => {
      if (!district) {
        setHoverState((prev) => (prev?.kind === 'district' ? null : prev));
        return;
      }
      const { x, y } = computeCoords(clientX, clientY);
      setHoverState({ kind: 'district', district, x, y });
    },
    [computeCoords]
  );

  const activeDistricts = useMemo(
    () =>
      showDistrictPins && selectedRegion
        ? getDistrictsByRegion(selectedRegion.region_id)
        : [],
    [showDistrictPins, selectedRegion]
  );

  const handleSelectRegion = useCallback(
    (region: Region) => {
      setSelectedRegion(region);
      onRegionSelect?.(region);
    },
    [setSelectedRegion, onRegionSelect]
  );

  const handleSelectDistrict = useCallback(
    (district: District) => {
      setSelectedDistrict(district);
      onDistrictSelect?.(district);
    },
    [setSelectedDistrict, onDistrictSelect]
  );

  const handleResetCamera = useCallback(() => {
    if (controlsRef.current) {
      controlsRef.current.object.position.set(0, 8.6, 8.2);
      controlsRef.current.target.set(0.1, 0.25, 0);
      controlsRef.current.update();
    }
  }, []);

  if (regions.length === 0) {
    return (
      <div className="flex h-full w-full items-center justify-center bg-slate-950/80 rounded-xl">
        <div className="text-center space-y-2">
          <div className="animate-spin h-8 w-8 border-2 border-emerald-500 border-t-transparent rounded-full mx-auto" />
          <p className="text-slate-400 text-sm">{t('map.loading')}</p>
        </div>
      </div>
    );
  }

  const effectiveMode = webglSupported ? viewMode : '2d';
  const hoveredRegionId = hoverState?.kind === 'region' ? hoverState.region.region_id : undefined;
  const hoveredRiverId = hoverState?.kind === 'river' ? hoverState.river.id : undefined;
  const hoveredDistrictId = hoverState?.kind === 'district' ? hoverState.district.id : undefined;

  const fallback2D = (
    <Map2DFallback
      regionsMap={regionsMap}
      activeLayer={activeLayer}
      showRivers={showRivers}
      selectedRegionId={selectedRegion?.region_id}
      activeDistricts={activeDistricts}
      selectedDistrictId={selectedDistrict?.id}
      hoveredRegionId={hoveredRegionId}
      hoveredRiverId={hoveredRiverId}
      hoveredDistrictId={hoveredDistrictId}
      language={language}
      onSelect={handleSelectRegion}
      onSelectDistrict={handleSelectDistrict}
      onHoverRegion={handleHoverRegion}
      onHoverRiver={handleHoverRiver}
      onHoverDistrict={handleHoverDistrict}
    />
  );

  return (
    <div ref={containerRef} className="relative h-full w-full select-none">
      {/* Top-right Rivers toggle, camera reset & 3D/2D switch */}
      <div className="absolute top-3 right-3 z-20 flex flex-wrap items-center justify-end gap-1.5">
        <button
          type="button"
          onClick={() => setShowRivers(!showRivers)}
          aria-pressed={showRivers}
          className={`flex items-center gap-1.5 rounded-lg backdrop-blur-md border px-2.5 py-1.5 text-[11px] font-semibold transition-all ${
            showRivers
              ? 'bg-sky-500/20 border-sky-400/50 text-sky-200 shadow-[0_0_16px_rgba(56,189,248,0.28)]'
              : 'bg-slate-950/85 border-slate-700/60 text-slate-400 hover:text-slate-200'
          }`}
        >
          <Waves size={12} className={showRivers ? 'text-sky-400 animate-pulse' : ''} />
          <span>{t('rivers.toggle')}</span>
        </button>

        {effectiveMode === '3d' && (
          <button
            type="button"
            onClick={handleResetCamera}
            title={t('map.reset_camera')}
            className="flex items-center gap-1 rounded-lg bg-slate-950/85 backdrop-blur-md border border-emerald-400/20 px-2.5 py-1.5 text-[11px] font-medium text-slate-300 hover:text-white hover:border-emerald-400/50 transition-colors"
          >
            <RotateCcw size={12} />
            <span className="hidden sm:inline">{t('map.reset_camera')}</span>
          </button>
        )}

        <div className="flex items-center rounded-lg bg-slate-950/85 backdrop-blur-md border border-emerald-400/20 p-0.5">
          <button
            type="button"
            disabled={!webglSupported}
            onClick={() => setViewMode('3d')}
            className={`flex items-center gap-1 rounded-md px-2 py-1 text-[11px] font-semibold transition-colors ${
              effectiveMode === '3d'
                ? 'bg-emerald-600 text-white'
                : 'text-slate-400 hover:text-slate-200 disabled:opacity-40'
            }`}
          >
            <Box size={12} />
            <span>3D</span>
          </button>
          <button
            type="button"
            onClick={() => setViewMode('2d')}
            className={`flex items-center gap-1 rounded-md px-2 py-1 text-[11px] font-semibold transition-colors ${
              effectiveMode === '2d'
                ? 'bg-emerald-600 text-white'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Layers size={12} />
            <span>2D</span>
          </button>
        </div>
      </div>

      {/* Selected region & optional district top-left HUD pill */}
      {selectedRegion && (
        <div className="pointer-events-none absolute top-3 left-3 z-20 rounded-lg bg-slate-950/85 backdrop-blur-md border border-emerald-400/25 px-3 py-1.5 shadow-lg">
          <p className="text-[10px] uppercase tracking-wider text-emerald-400 font-semibold">
            {t('general.selected')}
          </p>
          <p className="text-xs font-bold text-slate-100">
            {getRegionName(selectedRegion, language)}
            {selectedDistrict ? ` · ${getDistrictName(selectedDistrict, language)}` : ''} ·{' '}
            <span className="text-sky-400 font-mono tabular-nums">
              {(selectedDistrict?.soil_moisture_pct ?? selectedRegion.baseline_moisture_pct).toFixed(0)}%
            </span>
          </p>
        </div>
      )}

      {/* WebGL unavailable notice */}
      {!webglSupported && (
        <div className="absolute top-12 right-3 z-20 flex items-center gap-1.5 rounded-lg bg-amber-500/15 border border-amber-500/30 px-2.5 py-1 text-[10px] text-amber-200">
          <AlertCircle size={12} />
          <span>{t('map.webgl_fallback')}</span>
        </div>
      )}

      {/* Main 3D Canvas or 2D SVG Fallback */}
      {effectiveMode === '3d' ? (
        <CanvasErrorBoundary fallback={fallback2D}>
          <Canvas
            shadows
            dpr={[1, 2]}
            camera={{ position: [0, 8.6, 8.2], fov: 42, near: 0.1, far: 60 }}
            gl={{ antialias: true, powerPreference: 'high-performance' }}
          >
            <MapScene
              regionsMap={regionsMap}
              activeLayer={activeLayer}
              showRivers={showRivers}
              selectedRegionId={selectedRegion?.region_id}
              activeDistricts={activeDistricts}
              selectedDistrictId={selectedDistrict?.id}
              hoveredRegionId={hoveredRegionId}
              hoveredRiverId={hoveredRiverId}
              hoveredDistrictId={hoveredDistrictId}
              onSelect={handleSelectRegion}
              onSelectDistrict={handleSelectDistrict}
              onHoverRegion={handleHoverRegion}
              onHoverRiver={handleHoverRiver}
              onHoverDistrict={handleHoverDistrict}
              controlsRef={controlsRef}
            />
          </Canvas>
        </CanvasErrorBoundary>
      ) : (
        fallback2D
      )}

      {/* Hover Tooltip Overlay: Region / River / District */}
      {hoverState && (
        <div
          className="pointer-events-none absolute z-30 w-56 rounded-xl bg-slate-950/95 backdrop-blur-xl border border-emerald-400/30 p-3 shadow-2xl transition-transform duration-75"
          style={{
            left: Math.min(
              Math.max(12, hoverState.x + 14),
              (containerRef.current?.clientWidth ?? 420) - 236
            ),
            top: Math.max(12, hoverState.y - 115),
          }}
        >
          {hoverState.kind === 'region' ? (
            <>
              <div className="border-b border-slate-700/70 pb-1.5 mb-2">
                <p className="text-xs font-bold text-slate-100">
                  {getRegionName(hoverState.region, language)}
                </p>
              </div>
              <div className="space-y-1 text-[11px] tabular-nums">
                <div className="flex justify-between">
                  <span className="text-slate-400">{t('layer.moisture')}</span>
                  <span
                    className="font-mono font-semibold"
                    style={{ color: getRegionLayerColor(hoverState.region, 'moisture') }}
                  >
                    {hoverState.region.baseline_moisture_pct.toFixed(1)}%
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">NDVI</span>
                  <span className="font-mono font-semibold text-emerald-400">
                    {hoverState.region.ndvi.toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">LST</span>
                  <span className="font-mono font-semibold text-orange-400">
                    {hoverState.region.lst_celsius.toFixed(1)}°C
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">{t('advisory.grazing_status')}</span>
                  <span className="font-semibold text-slate-200">
                    {translateGrazingStatus(hoverState.region.grazing_status, t)}
                  </span>
                </div>
              </div>
            </>
          ) : hoverState.kind === 'district' ? (
            <>
              <div className="border-b border-emerald-500/30 pb-1.5 mb-2">
                <p className="text-[10px] uppercase tracking-wider text-sky-400 font-semibold">
                  {t('district.label')}
                </p>
                <p className="text-xs font-bold text-slate-100">
                  {getDistrictName(hoverState.district, language)}
                </p>
              </div>
              <div className="space-y-1 text-[11px] tabular-nums">
                <div className="flex justify-between">
                  <span className="text-slate-400">{t('layer.moisture')}</span>
                  <span className="font-mono font-semibold text-sky-300">
                    {hoverState.district.soil_moisture_pct.toFixed(1)}%
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">NDVI</span>
                  <span className="font-mono font-semibold text-emerald-400">
                    {hoverState.district.ndvi.toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">{t('advisory.soil')}</span>
                  <span className="font-semibold text-slate-200">
                    {hoverState.district.soil_type[language] ?? hoverState.district.soil_type.en}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">{t('myfarm.water_cost')}</span>
                  <span className="font-mono font-semibold text-amber-300">
                    {hoverState.district.water_cost_per_m3_uzs} UZS/m³
                  </span>
                </div>
              </div>
            </>
          ) : (
            <>
              <div className="border-b border-sky-500/30 pb-1.5 mb-2 flex items-center justify-between gap-2">
                <p className="text-xs font-bold text-sky-200 flex items-center gap-1.5">
                  <Waves size={13} className="text-sky-400 flex-shrink-0" />
                  <span>{hoverState.river.names[language]}</span>
                </p>
              </div>
              <div className="space-y-1.5 text-[11px]">
                <p className="text-[10px] uppercase tracking-wider text-sky-400 font-semibold">
                  {t('rivers.flow_route')}
                </p>
                <p className="text-slate-200 leading-snug">
                  {hoverState.river.flowSummary[language]}
                </p>
              </div>
            </>
          )}
        </div>
      )}

      {/* Floating Legend (adapts to active satellite layer + hydrography overlay) */}
      <div className="pointer-events-none absolute bottom-3 left-3 z-20 rounded-xl bg-slate-950/85 backdrop-blur-md border border-emerald-400/20 px-3 py-2 space-y-1.5 shadow-lg">
        <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-300">
          {t(`layer.${activeLayer}`)}
        </p>
        <div className="flex flex-wrap items-center gap-3 text-[10px] text-slate-300">
          {activeLayer === 'moisture' && (
            <>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-sm bg-emerald-500 ring-1 ring-sky-400/60" />
                {t('map.legend_optimal')}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-sm bg-amber-500" />
                {t('map.legend_moderate')}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-sm bg-red-500" />
                {t('map.legend_drought')}
              </span>
            </>
          )}
          {activeLayer === 'ndvi' && (
            <>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-sm bg-emerald-500" />
                {t('map.legend_ndvi_high')}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-sm bg-amber-500" />
                {t('map.legend_ndvi_mid')}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-sm bg-red-500" />
                {t('map.legend_ndvi_low')}
              </span>
            </>
          )}
          {activeLayer === 'ndwi' && (
            <>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-sm bg-sky-500" />
                {t('map.legend_ndwi_high')}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-sm bg-amber-500" />
                {t('map.legend_ndwi_mid')}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-sm bg-red-500" />
                {t('map.legend_ndwi_low')}
              </span>
            </>
          )}
          {activeLayer === 'lst' && (
            <>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-sm bg-sky-500" />
                {t('map.legend_lst_low')}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-sm bg-amber-500" />
                {t('map.legend_lst_mid')}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-sm bg-red-500" />
                {t('map.legend_lst_high')}
              </span>
            </>
          )}
        </div>

        {showRivers && (
          <div className="pt-1 border-t border-slate-800/80 flex flex-wrap items-center gap-3 text-[10px] text-sky-300">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-1 w-4 rounded-full bg-sky-400 shadow-[0_0_8px_#38bdf8]" />
              {t('rivers.legend_river')}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-1 w-4 rounded-full border-t-2 border-dashed border-cyan-300" />
              {t('rivers.legend_canal')}
            </span>
          </div>
        )}
      </div>

      {/* Bottom-right orbit hint */}
      {effectiveMode === '3d' && (
        <div className="pointer-events-none hidden sm:block absolute bottom-3 right-3 z-20 rounded-lg bg-slate-950/75 backdrop-blur-md border border-slate-700/50 px-2.5 py-1 text-[10px] text-slate-400">
          {t('sim.orbit_hint')}
        </div>
      )}
    </div>
  );
};
