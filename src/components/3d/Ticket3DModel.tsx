import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

type Ticket3DModelProps = {
  tier?: "vip" | "backstage" | "ga";
  title?: string;
  date?: string;
  interactive?: boolean;
};

export default function Ticket3DModel({ tier = "vip", title = "SOYED PASS 2026", date = "DEC 2026", interactive = true }: Ticket3DModelProps) {
  const meshRef = useRef<THREE.Group>(null);

  // Define colors based on tier
  const tierColors = useMemo(() => {
    switch (tier) {
      case "backstage":
        return { primary: "#ff6b00", secondary: "#a855f7", accent: "#ffaa00", emissive: "#662200" };
      case "ga":
        return { primary: "#3b82f6", secondary: "#9333ea", accent: "#60a5fa", emissive: "#002266" };
      case "vip":
      default:
        return { primary: "#a855f7", secondary: "#ff6b00", accent: "#c084fc", emissive: "#4a044e" };
    }
  }, [tier]);

  // Create canvas texture for ticket details & barcode
  const ticketTexture = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 1024;
    canvas.height = 512;
    const ctx = canvas.getContext("2d");

    if (ctx) {
      // Dark gradient background
      const grad = ctx.createLinearGradient(0, 0, 1024, 512);
      grad.addColorStop(0, "#0b0c10");
      grad.addColorStop(0.5, "#161722");
      grad.addColorStop(1, tierColors.primary);
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 1024, 512);

      // Glass overlay lines
      ctx.strokeStyle = "rgba(255, 255, 255, 0.15)";
      ctx.lineWidth = 2;
      for (let i = 0; i < 1024; i += 40) {
        ctx.beginPath();
        ctx.moveTo(i, 0);
        ctx.lineTo(i - 200, 512);
        ctx.stroke();
      }

      // Border frame
      ctx.strokeStyle = tierColors.accent;
      ctx.lineWidth = 12;
      ctx.strokeRect(16, 16, 992, 480);

      // Header Tag
      ctx.fillStyle = tierColors.primary;
      ctx.fillRect(40, 40, 260, 48);
      ctx.fillStyle = "#ffffff";
      ctx.font = "bold 26px sans-serif";
      ctx.fillText(tier.toUpperCase() + " ACCESS", 60, 74);

      // Title
      ctx.fillStyle = "#ffffff";
      ctx.font = "bold 44px sans-serif";
      ctx.fillText(title.toUpperCase(), 40, 150);

      // Subtitle / Date
      ctx.fillStyle = "rgba(255, 255, 255, 0.75)";
      ctx.font = "24px sans-serif";
      ctx.fillText("SOYED PLATFORM • DIGITAL VIP PASS", 40, 195);
      ctx.fillText("DATE: " + date + " • ENTRY CODE #8892", 40, 230);

      // Barcode strips
      ctx.fillStyle = "#ffffff";
      const startX = 40;
      const barY = 320;
      const barHeight = 120;

      // Draw barcode lines
      let currentX = startX;
      for (let i = 0; i < 45; i++) {
        const w = (i % 3 === 0 ? 8 : i % 2 === 0 ? 4 : 2);
        ctx.fillRect(currentX, barY, w, barHeight);
        currentX += w + (i % 4 === 0 ? 6 : 3);
      }

      // Unique Ticket Serial number below barcode
      ctx.font = "bold 20px monospace";
      ctx.fillText("SN-894-3029-VIP-2026", 40, 470);

      // QR Code Box Placeholder on the right
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(720, 160, 240, 240);
      ctx.fillStyle = "#0b0c10";
      ctx.fillRect(735, 175, 210, 210);

      // QR Code inner blocks simulation
      ctx.fillStyle = tierColors.accent;
      for (let r = 0; r < 7; r++) {
        for (let c = 0; c < 7; c++) {
          if ((r + c) % 2 === 0 || (r * c) % 3 === 0) {
            ctx.fillRect(745 + c * 27, 185 + r * 27, 22, 22);
          }
        }
      }
    }

    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    return texture;
  }, [tierColors, tier, title, date]);

  // Create geometry for ticket pass (rounded box with notch cuts)
  const ticketGeometry = useMemo(() => {
    return new THREE.BoxGeometry(3.6, 1.8, 0.08);
  }, []);

  // Animation loop
  useFrame((state, delta) => {
    if (!meshRef.current || !interactive) return;
    meshRef.current.rotation.y += delta * 0.4;
    meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.8) * 0.08;
    meshRef.current.position.y = Math.sin(state.clock.elapsedTime * 1.5) * 0.1;
  });

  return (
    <group ref={meshRef}>
      {/* Main Ticket Mesh */}
      <mesh geometry={ticketGeometry}>
        <meshPhysicalMaterial
          map={ticketTexture}
          roughness={0.2}
          metalness={0.7}
          clearcoat={0.9}
          clearcoatRoughness={0.1}
          emissive={tierColors.emissive}
          emissiveIntensity={0.2}
        />
      </mesh>

      {/* Glowing Edge Border Ring */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[3.64, 1.84, 0.06]} />
        <meshBasicMaterial color={tierColors.primary} wireframe transparent opacity={0.3} />
      </mesh>

      {/* Holographic accent spheres / lights around ticket */}
      <pointLight position={[2, 1, 2]} color={tierColors.primary} intensity={2.5} distance={8} />
      <pointLight position={[-2, -1, 1]} color="#ff6b00" intensity={2} distance={8} />
    </group>
  );
}
