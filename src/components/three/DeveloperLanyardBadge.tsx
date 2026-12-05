"use client";

import * as React from "react";
import dynamic from "next/dynamic";
import { Cpu, Move3d } from "lucide-react";
import {
  useIsClient,
  useMediaQuery,
  useReducedMotionPreference,
  useWebGLSupport,
} from "@/hooks/use-viewport-capability";
import { useTheme, type ThemeMode } from "@/components/providers/theme-provider";

const Lanyard = dynamic(
  () => import("@/components/react-bits/Lanyard"),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full items-center justify-center text-xs font-medium text-[#A1A1AA]">
        Initializing 3D Badge...
      </div>
    ),
  }
);

function generateBadgeTextures(theme: ThemeMode): { front: string; back: string } {
  const isLight = theme === "light";
  const makeSide = (isBack: boolean) => {
    const canvas = document.createElement("canvas");
    canvas.width = 720;
    canvas.height = 1020;
    const ctx = canvas.getContext("2d");
    if (!ctx) return "";

    const bg = ctx.createLinearGradient(0, 0, 720, 1020);
    if (isLight) {
      bg.addColorStop(0, "#FFFFFF");
      bg.addColorStop(0.55, "#F8FAFC");
      bg.addColorStop(1, "#EEF2FF");
    } else {
      bg.addColorStop(0, "#151624");
      bg.addColorStop(0.55, "#0B0C14");
      bg.addColorStop(1, "#050508");
    }
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 720, 1020);

    const glow = ctx.createRadialGradient(540, 180, 20, 540, 180, 460);
    glow.addColorStop(0, isLight ? "rgba(109, 40, 217, 0.14)" : "rgba(139, 92, 246, 0.28)");
    glow.addColorStop(1, "rgba(139, 92, 246, 0)");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, 720, 1020);

    ctx.strokeStyle = isLight ? "rgba(15, 23, 42, 0.06)" : "rgba(255, 255, 255, 0.045)";
    ctx.lineWidth = 1;
    for (let x = 60; x < 720; x += 60) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, 1020);
      ctx.stroke();
    }
    for (let y = 60; y < 1020; y += 60) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(720, y);
      ctx.stroke();
    }

    ctx.strokeStyle = isLight ? "rgba(15, 23, 42, 0.14)" : "rgba(255, 255, 255, 0.14)";
    ctx.lineWidth = 2;
    ctx.strokeRect(36, 36, 648, 948);

    ctx.fillStyle = isLight ? "rgba(109, 40, 217, 0.12)" : "rgba(139, 92, 246, 0.22)";
    ctx.fillRect(68, 128, 104, 104);
    ctx.strokeStyle = isLight ? "rgba(109, 40, 217, 0.55)" : "rgba(139, 92, 246, 0.7)";
    ctx.strokeRect(68, 128, 104, 104);

    ctx.fillStyle = isLight ? "#0F172A" : "#F5F5F7";
    ctx.font = "bold 46px sans-serif";
    ctx.fillText("YJ", 90, 196);

    ctx.fillStyle = isLight ? "#0E7490" : "#67E8F9";
    ctx.font = "600 20px monospace";
    ctx.fillText(isBack ? "ARCHITECTURE & LINKS" : "INDEPENDENT PARTNER", 204, 174);
    ctx.fillStyle = isLight ? "#475569" : "#A1A1AA";
    ctx.font = "500 18px sans-serif";
    ctx.fillText("USA • UK • Canada • UAE", 204, 210);

    if (!isBack) {
      ctx.fillStyle = isLight ? "#0F172A" : "#F5F5F7";
      ctx.font = "bold 62px sans-serif";
      ctx.fillText("Yogita Jha", 68, 400);

      ctx.fillStyle = "#6D28D9";
      ctx.fillRect(68, 434, 96, 4);

      ctx.fillStyle = isLight ? "#1E293B" : "#E4E4E7";
      ctx.font = "600 32px sans-serif";
      ctx.fillText("AI Engineer", 68, 515);
      ctx.fillText("Automation Specialist", 68, 565);
      ctx.fillStyle = isLight ? "#475569" : "#A1A1AA";
      ctx.font = "500 28px sans-serif";
      ctx.fillText("Full-Stack Developer", 68, 615);

      const chips = [
        "AI Agents & LangGraph",
        "Voice & Front Desk AI",
        "Next.js • Python • Supabase",
      ];
      chips.forEach((chip, idx) => {
        const y = 700 + idx * 66;
        ctx.fillStyle = isLight ? "rgba(15, 23, 42, 0.04)" : "rgba(255, 255, 255, 0.04)";
        ctx.fillRect(68, y, 584, 48);
        ctx.strokeStyle = isLight ? "rgba(15, 23, 42, 0.1)" : "rgba(255, 255, 255, 0.1)";
        ctx.strokeRect(68, y, 584, 48);
        ctx.fillStyle = isLight ? "#0E7490" : "#67E8F9";
        ctx.font = "500 22px monospace";
        ctx.fillText(`0${idx + 1}`, 88, y + 32);
        ctx.fillStyle = isLight ? "#0F172A" : "#F5F5F7";
        ctx.font = "500 22px sans-serif";
        ctx.fillText(chip, 144, y + 32);
      });

      ctx.fillStyle = isLight ? "#475569" : "#A1A1AA";
      ctx.font = "500 18px monospace";
      ctx.fillText("DRAG OR CLICK BADGE TO FLIP", 68, 946);
    } else {
      ctx.fillStyle = isLight ? "#0F172A" : "#F5F5F7";
      ctx.font = "bold 40px sans-serif";
      ctx.fillText("Core Delivery Focus", 68, 360);

      const lines = [
        "• Business-first AI automation",
        "• 24/7 chat & voice receptionists",
        "• Conversion websites & CRMs",
        "• Custom ERP & document AI",
        "",
        "github.com/yogita-06",
        "linkedin.com/in/yogita06",
        "jhayogita06@gmail.com",
      ];
      lines.forEach((line, idx) => {
        ctx.fillStyle =
          line.includes("@") || line.includes("com/")
            ? isLight
              ? "#0E7490"
              : "#67E8F9"
            : isLight
            ? "#475569"
            : "#A1A1AA";
        ctx.font =
          line.includes("@") || line.includes("com/")
            ? "600 24px monospace"
            : "500 25px sans-serif";
        ctx.fillText(line, 68, 440 + idx * 54);
      });
    }

    return canvas.toDataURL("image/png");
  };

  return {
    front: makeSide(false),
    back: makeSide(true),
  };
}

export function DeveloperLanyardBadge() {
  const hostRef = React.useRef<HTMLDivElement>(null);
  const { theme } = useTheme();
  const [enteredView, setEnteredView] = React.useState(false);
  const isClient = useIsClient();
  const isMobile = useMediaQuery("(max-width: 1023px)");
  const reducedMotion = useReducedMotionPreference();
  const webglSupported = useWebGLSupport();

  // Only load Three.js Lanyard once scrolled near the About section
  React.useEffect(() => {
    const el = hostRef.current;
    if (!el || enteredView || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setEnteredView(true);
          observer.disconnect();
        }
      },
      { rootMargin: "240px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [enteredView]);

  const textures = React.useMemo(() => {
    if (!enteredView || !isClient || isMobile || reducedMotion || !webglSupported)
      return null;
    return generateBadgeTextures(theme);
  }, [enteredView, isClient, isMobile, reducedMotion, webglSupported, theme]);

  if (isMobile || reducedMotion || !webglSupported || !textures) {
    return (
      <div
        ref={hostRef}
        className="glass-panel metallic-sheen mx-auto flex max-w-sm flex-col justify-between rounded-3xl border border-white/[0.12] p-7 shadow-[0_24px_60px_-20px_rgba(139,92,246,0.35)]"
      >
        <div className="flex items-center justify-between">
          <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#8B5CF6]/50 bg-[#6D28D9]/30 font-display text-lg font-bold text-white">
            YJ
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#67E8F9]/35 bg-[#67E8F9]/10 px-3 py-1 font-mono-tech text-[10px] font-medium text-[#67E8F9]">
            <Cpu className="h-3 w-3" aria-hidden="true" />
            AI &amp; Full-Stack
          </span>
        </div>

        <div className="mt-8">
          <p className="font-display text-2xl font-bold text-[#F5F5F7]">
            Yogita Jha
          </p>
          <div className="my-3 h-0.5 w-12 bg-[#8B5CF6]" />
          <p className="text-sm font-semibold text-[#F5F5F7]/90">
            AI Engineer &bull; Automation Specialist
          </p>
          <p className="mt-1 text-xs text-[#A1A1AA]">
            Full-Stack Developer &bull; USA, UK, Canada &amp; UAE
          </p>
        </div>

        <div className="mt-8 space-y-2 border-t border-white/[0.08] pt-4 text-xs text-[#A1A1AA]">
          <div className="flex justify-between">
            <span>Focus</span>
            <span className="text-[#F5F5F7]">AI Systems &amp; Automation</span>
          </div>
          <div className="flex justify-between">
            <span>Stack</span>
            <span className="font-mono-tech text-[#67E8F9]">Next.js &bull; Python</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={hostRef}
      className="glass-panel relative h-[460px] w-full overflow-hidden rounded-3xl border border-white/[0.08]"
    >
      <div className="pointer-events-none absolute left-4 right-4 top-4 z-10 flex items-center justify-between">
        <span className="font-mono-tech text-[10px] uppercase tracking-wider text-[#A1A1AA]">
          Interactive 3D Identity Badge
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#050508]/80 px-2.5 py-1 font-mono-tech text-[10px] text-[#67E8F9] backdrop-blur-md">
          <Move3d className="h-3 w-3" aria-hidden="true" />
          Drag or Click to Flip
        </span>
      </div>

      <Lanyard
        frontImage={textures.front}
        backImage={textures.back}
        finish="metallic"
        metal="silver"
        anchor="center"
        intro={false}
        cardColor={theme === "light" ? "#FFFFFF" : "#0B0C14"}
        strapColor={theme === "light" ? "#1E293B" : "#0A0B12"}
        strapWidth={0.28}
        size={1.04}
        breeze={0.3}
        interactive
      />
    </div>
  );
}
