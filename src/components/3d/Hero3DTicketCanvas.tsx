import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { useReducedMotion } from "motion/react";
import Ticket3DModel from "./Ticket3DModel";
import AtmosphericParticles from "./AtmosphericParticles";

type Hero3DTicketCanvasProps = {
  className?: string;
  onOpenCheckout?: () => void;
};

function Hero3DScene() {
  return (
    <>
      <ambientLight intensity={0.6} />
      <directionalLight position={[5, 5, 5]} intensity={1.5} color="#ffffff" />
      <pointLight position={[-4, 2, 3]} intensity={3} color="#a855f7" />
      <pointLight position={[4, -2, 2]} intensity={3} color="#ff6b00" />
      <Ticket3DModel tier="vip" title="SOYED ARENA LIVE" date="2026 PASS" />
      <AtmosphericParticles count={180} />
    </>
  );
}

function FallbackCard({ onOpenCheckout }: { onOpenCheckout?: () => void }) {
  return (
    <div className="relative size-full flex items-center justify-center p-6 bg-gradient-to-br from-card via-background to-deep rounded-[var(--radius-card)] border border-border/80 shadow-2xl overflow-hidden group">
      {/* Background glow */}
      <div className="absolute -top-24 -left-24 size-64 bg-accent-violet/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -right-24 size-64 bg-accent-orange/20 rounded-full blur-3xl pointer-events-none" />

      {/* Styled VIP Pass graphic */}
      <div className="relative w-full max-w-sm p-6 bg-card/90 backdrop-blur-xl border border-accent-violet/40 rounded-2xl shadow-xl flex flex-col gap-4 transform transition-transform duration-500 group-hover:scale-[1.02]">
        <div className="flex items-center justify-between border-b border-border pb-3">
          <span className="text-xs font-mono tracking-widest text-accent-violet uppercase bg-accent-violet/10 px-3 py-1 rounded-full border border-accent-violet/30">
            VIP ACCESS PASS
          </span>
          <span className="text-xs font-mono text-muted-foreground">#SOYED-8892</span>
        </div>

        <div>
          <h3 className="text-xl font-heading font-bold text-foreground tracking-tight">SOYED ARENA LIVE</h3>
          <p className="text-xs text-muted-foreground mt-1">Digital Concert Pass • Instant QR Delivery</p>
        </div>

        <div className="flex items-center justify-between pt-2 border-t border-border/60 text-xs font-mono text-muted-foreground">
          <span>DATE: DEC 2026</span>
          <span className="text-accent-orange font-semibold">ONLINE CHECKOUT</span>
        </div>

        {onOpenCheckout && (
          <button
            onClick={onOpenCheckout}
            className="mt-2 w-full btn-primary btn-sm rounded-xl font-sans text-sm flex items-center justify-center gap-2"
          >
            <span>Interactive 3D Checkout</span>
          </button>
        )}
      </div>
    </div>
  );
}

export default function Hero3DTicketCanvas({ className, onOpenCheckout }: Hero3DTicketCanvasProps) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return (
      <div className={className}>
        <FallbackCard onOpenCheckout={onOpenCheckout} />
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden rounded-[var(--radius-card)] bg-gradient-to-b from-[#0e0f15] to-[#08090d] border border-border/60 ${className}`}>
      <Suspense fallback={<FallbackCard onOpenCheckout={onOpenCheckout} />}>
        <Canvas
          camera={{ position: [0, 0, 4.2], fov: 45 }}
          className="size-full"
          gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        >
          <Hero3DScene />
        </Canvas>
      </Suspense>

      {/* Floating 3D Badge & Action overlay */}
      <div className="absolute bottom-4 left-4 right-4 z-10 flex items-center justify-between p-3 rounded-xl bg-card/75 backdrop-blur-md border border-border/60 text-xs text-muted-foreground">
        <div className="flex items-center gap-2">
          <span className="size-2 rounded-full bg-accent-violet animate-pulse" />
          <span className="font-mono text-foreground font-medium">3D Interactive VIP Pass</span>
        </div>
        {onOpenCheckout && (
          <button
            onClick={onOpenCheckout}
            className="px-3 py-1.5 rounded-lg bg-accent-violet text-white hover:bg-accent-violet/80 transition-colors font-medium text-xs flex items-center gap-1.5 cursor-pointer"
          >
            Inspect Ticket 3D
          </button>
        )}
      </div>
    </div>
  );
}
