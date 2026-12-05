"use client";

import * as React from "react";
import * as THREE from "three";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  useInViewport,
  useMediaQuery,
  useReducedMotionPreference,
  useTabVisible,
  useWebGLSupport,
} from "@/hooks/use-viewport-capability";
import { useTheme } from "@/components/providers/theme-provider";

export interface CoreNodeDef {
  id: string;
  label: string;
  purpose: string;
  position: [number, number, number];
  color: string;
}

export const AI_CORE_NODES: CoreNodeDef[] = [
  {
    id: "ai-agents",
    label: "AI Agents",
    purpose:
      "Autonomous multi-step agents executing research, triage, and tool workflows.",
    position: [1.85, 0.85, 0.45],
    color: "#8B5CF6",
  },
  {
    id: "crm",
    label: "CRM",
    purpose:
      "Syncs qualified prospects, pipeline stages, and structured client records.",
    position: [-1.85, 0.78, 0.55],
    color: "#67E8F9",
  },
  {
    id: "support",
    label: "Customer Support",
    purpose:
      "24/7 knowledge-grounded assistance with seamless human escalation.",
    position: [1.88, -0.7, -0.4],
    color: "#67E8F9",
  },
  {
    id: "automation",
    label: "Automation",
    purpose:
      "Eliminates repetitive manual data entry across email, WhatsApp, and APIs.",
    position: [-1.82, -0.82, -0.45],
    color: "#8B5CF6",
  },
  {
    id: "analytics",
    label: "Analytics",
    purpose:
      "Surfaces clear operational metrics, lead trends, and workflow status.",
    position: [0.3, 1.65, -0.85],
    color: "#A78BFA",
  },
  {
    id: "appointments",
    label: "Appointments",
    purpose:
      "Checks calendar windows, books consultations, and queues reminders.",
    position: [-0.3, -1.62, 0.75],
    color: "#67E8F9",
  },
];

function ParticleField({ count }: { count: number }) {
  const positions = React.useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / count);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const radius = 2.55 + ((i * 17) % 10) * 0.13;
      arr[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      arr[i * 3 + 2] = radius * Math.cos(phi);
    }
    return arr;
  }, [count]);

  const pointsRef = React.useRef<THREE.Points>(null);

  useFrame((_, delta) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y += delta * 0.04;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.034}
        color="#A5B4FC"
        transparent
        opacity={0.55}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

function ConnectionBeams({
  activeNodeId,
  isLight,
}: {
  activeNodeId: string | null;
  isLight: boolean;
}) {
  const lineGeometries = React.useMemo(() => {
    return AI_CORE_NODES.map((node) => {
      const geom = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(0, 0, 0),
        new THREE.Vector3(...node.position),
      ]);
      return { id: node.id, color: node.color, geom };
    });
  }, []);

  React.useEffect(() => {
    return () => {
      lineGeometries.forEach((item) => item.geom.dispose());
    };
  }, [lineGeometries]);

  return (
    <group>
      {lineGeometries.map((item) => {
        const isActive = activeNodeId === item.id;
        return (
          <lineSegments key={item.id} geometry={item.geom}>
            <lineBasicMaterial
              color={
                isActive
                  ? isLight
                    ? "#0891B2"
                    : "#67E8F9"
                  : isLight
                  ? "#6D28D9"
                  : item.color
              }
              transparent
              opacity={isActive ? 0.92 : isLight ? 0.45 : 0.35}
            />
          </lineSegments>
        );
      })}
    </group>
  );
}

function CoreAssembly({
  activeNodeId,
  onSelectNode,
  scrollProgress,
  isLight,
}: {
  activeNodeId: string | null;
  onSelectNode: (id: string | null) => void;
  scrollProgress: number;
  isLight: boolean;
}) {
  const rootRef = React.useRef<THREE.Group>(null);
  const floatGroupRef = React.useRef<THREE.Group>(null);
  const ring1Ref = React.useRef<THREE.Mesh>(null);
  const ring2Ref = React.useRef<THREE.Mesh>(null);
  const ring3Ref = React.useRef<THREE.Mesh>(null);
  const innerLatticeRef = React.useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const pointerX = state.pointer.x;
    const pointerY = state.pointer.y;

    if (rootRef.current) {
      const targetRotY = pointerX * 0.3 + scrollProgress * 0.7 + t * 0.08;
      const targetRotX = -pointerY * 0.2 + scrollProgress * 0.3;
      rootRef.current.rotation.y = THREE.MathUtils.lerp(
        rootRef.current.rotation.y,
        targetRotY,
        Math.min(1, delta * 3.5)
      );
      rootRef.current.rotation.x = THREE.MathUtils.lerp(
        rootRef.current.rotation.x,
        targetRotX,
        Math.min(1, delta * 3.5)
      );
      const targetScale = 1 - scrollProgress * 0.14;
      rootRef.current.scale.setScalar(
        THREE.MathUtils.lerp(
          rootRef.current.scale.x,
          targetScale,
          Math.min(1, delta * 4)
        )
      );
    }

    if (floatGroupRef.current) {
      floatGroupRef.current.position.y = Math.sin(t * 1.4) * 0.08;
    }
    if (ring1Ref.current) ring1Ref.current.rotation.z += delta * 0.16;
    if (ring2Ref.current) ring2Ref.current.rotation.x -= delta * 0.12;
    if (ring3Ref.current) ring3Ref.current.rotation.y += delta * 0.14;
    if (innerLatticeRef.current) {
      innerLatticeRef.current.rotation.y -= delta * 0.22;
      innerLatticeRef.current.rotation.x += delta * 0.1;
    }
  });

  return (
    <group ref={rootRef}>
      {/* Central Obsidian / Metallic Core */}
      <group ref={floatGroupRef}>
        <mesh>
          <sphereGeometry args={[0.74, 24, 24]} />
          <meshStandardMaterial
            color={isLight ? "#E2E8F0" : "#15162B"}
            metalness={isLight ? 0.72 : 0.86}
            roughness={0.18}
            emissive={isLight ? "#6D28D9" : "#4C1D95"}
            emissiveIntensity={isLight ? 0.28 : 0.62}
          />
        </mesh>

        {/* Outer Faceted Glass Lattice */}
        <mesh ref={innerLatticeRef}>
          <icosahedronGeometry args={[0.98, 1]} />
          <meshStandardMaterial
            color={isLight ? "#6D28D9" : "#8B5CF6"}
            wireframe
            transparent
            opacity={isLight ? 0.55 : 0.44}
            emissive="#6366F1"
            emissiveIntensity={isLight ? 0.35 : 0.7}
          />
        </mesh>

        {/* Soft Volumetric Inner Halo */}
        <mesh>
          <sphereGeometry args={[1.1, 18, 18]} />
          <meshBasicMaterial
            color="#8B5CF6"
            transparent
            opacity={isLight ? 0.1 : 0.08}
            depthWrite={false}
          />
        </mesh>
      </group>

      {/* Concentric Orbital Rings */}
      <mesh ref={ring1Ref} rotation={[Math.PI / 3, 0.3, 0]}>
        <torusGeometry args={[1.55, 0.014, 10, 56]} />
        <meshStandardMaterial
          color={isLight ? "#64748B" : "#CBD5E1"}
          metalness={0.88}
          roughness={0.22}
          emissive="#6366F1"
          emissiveIntensity={isLight ? 0.25 : 0.45}
        />
      </mesh>

      <mesh ref={ring2Ref} rotation={[-Math.PI / 3.5, 0.8, 0.4]}>
        <torusGeometry args={[1.92, 0.011, 10, 56]} />
        <meshStandardMaterial
          color={isLight ? "#0891B2" : "#67E8F9"}
          metalness={0.75}
          roughness={0.22}
          emissive={isLight ? "#0891B2" : "#22D3EE"}
          emissiveIntensity={isLight ? 0.35 : 0.55}
        />
      </mesh>

      <mesh ref={ring3Ref} rotation={[0.45, -0.5, Math.PI / 2.6]}>
        <torusGeometry args={[2.24, 0.009, 10, 56]} />
        <meshStandardMaterial
          color={isLight ? "#6D28D9" : "#8B5CF6"}
          metalness={0.85}
          roughness={0.25}
          emissive="#8B5CF6"
          emissiveIntensity={isLight ? 0.3 : 0.5}
        />
      </mesh>

      <ConnectionBeams activeNodeId={activeNodeId} isLight={isLight} />

      {/* Orbiting Business Function Nodes */}
      {AI_CORE_NODES.map((node) => {
        const isActive = activeNodeId === node.id;
        return (
          <group key={node.id} position={node.position}>
            <mesh
              onPointerOver={(e) => {
                e.stopPropagation();
                document.body.style.cursor = "pointer";
                onSelectNode(node.id);
              }}
              onPointerOut={() => {
                document.body.style.cursor = "auto";
              }}
              onClick={(e) => {
                e.stopPropagation();
                onSelectNode(isActive ? null : node.id);
              }}
            >
              <sphereGeometry args={[isActive ? 0.16 : 0.115, 16, 16]} />
              <meshStandardMaterial
                color={node.color}
                emissive={node.color}
                emissiveIntensity={isActive ? 1.9 : 0.95}
                metalness={0.4}
                roughness={0.2}
              />
            </mesh>

            {/* Outer Halo Ring */}
            <mesh rotation={[Math.PI / 2, 0, 0]}>
              <ringGeometry args={[0.18, 0.215, 20]} />
              <meshBasicMaterial
                color={node.color}
                transparent
                opacity={isActive ? 0.9 : 0.28}
                side={THREE.DoubleSide}
              />
            </mesh>
          </group>
        );
      })}

      <ParticleField count={48} />
    </group>
  );
}

interface AICoreSceneProps {
  activeNodeId: string | null;
  onSelectNode: (id: string | null) => void;
  scrollProgress?: number;
}

export default function AICoreScene({
  activeNodeId,
  onSelectNode,
  scrollProgress = 0,
}: AICoreSceneProps) {
  const { theme } = useTheme();
  const isLight = theme === "light";
  const containerRef = React.useRef<HTMLDivElement>(null);
  const inView = useInViewport(containerRef, "120px");
  const tabVisible = useTabVisible();
  const reducedMotion = useReducedMotionPreference();
  const webglSupported = useWebGLSupport();
  const isMobile = useMediaQuery("(max-width: 767px)");
  const [canvasReady, setCanvasReady] = React.useState(false);

  React.useEffect(() => {
    const id = window.setTimeout(() => setCanvasReady(true), 120);
    return () => window.clearTimeout(id);
  }, []);

  const active =
    canvasReady && inView && tabVisible && !reducedMotion && webglSupported;
  const activeNode = AI_CORE_NODES.find((n) => n.id === activeNodeId) ?? null;

  return (
    <div ref={containerRef} className="flex w-full flex-col gap-3">
      <div className="relative flex h-[300px] w-full items-center justify-center sm:h-[360px] lg:h-[400px]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-10 rounded-full bg-[radial-gradient(circle,rgba(139,92,246,0.2)_0%,rgba(99,102,241,0.08)_45%,transparent_72%)] blur-2xl"
        />

        {canvasReady && webglSupported && !reducedMotion ? (
          <Canvas
            frameloop={active ? "always" : "never"}
            dpr={isMobile ? 1 : [1, 1.5]}
            camera={{ position: [0, 0.1, 7.2], fov: 40 }}
            gl={{ antialias: true, alpha: true, powerPreference: "default" }}
            role="img"
            aria-label="Interactive 3D AI Systems Core Visualization"
            className="h-full w-full"
          >
            <ambientLight intensity={isLight ? 0.95 : 0.5} />
            <pointLight position={[4, 4, 4]} intensity={24} color="#8B5CF6" />
            <pointLight position={[-4, -3, 3]} intensity={16} color={isLight ? "#0891B2" : "#67E8F9"} />
            <directionalLight position={[0, 5, 2]} intensity={isLight ? 1.8 : 1.25} color="#E2E8F0" />

            <CoreAssembly
              activeNodeId={activeNodeId}
              onSelectNode={onSelectNode}
              scrollProgress={scrollProgress}
              isLight={isLight}
            />
          </Canvas>
        ) : (
          <div className="glass-panel relative flex h-56 w-56 flex-col items-center justify-center rounded-full border border-[#8B5CF6]/40 p-6 text-center">
            <div className="h-20 w-20 rounded-full border border-[#67E8F9]/40 bg-gradient-to-br from-[#8B5CF6]/35 to-[#6366F1]/20 shadow-[0_0_40px_rgba(139,92,246,0.45)]" />
            <p className="mt-3 font-display text-xs font-semibold text-[#F5F5F7]">
              AI Orchestration Core
            </p>
          </div>
        )}
      </div>

      {activeNode && (
        <div
          role="status"
          aria-live="polite"
          className="rounded-xl border border-[#67E8F9]/30 bg-[#050508]/90 px-4 py-3"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono-tech text-[11px] font-semibold uppercase tracking-wider text-[#67E8F9]">
              {activeNode.label}
            </span>
            <span className="font-mono-tech text-[10px] text-[#A1A1AA]">
              Core Module
            </span>
          </div>
          <p className="mt-1 text-xs leading-relaxed text-[#F5F5F7]/90">
            {activeNode.purpose}
          </p>
        </div>
      )}
    </div>
  );
}
