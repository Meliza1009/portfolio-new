import { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';

export function DawnIntro({ onComplete }) {
  const [renderProgress, setRenderProgress] = useState(0);
  const [introEnded, setIntroEnded] = useState(false);

  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const touchStartY = useRef(0);
  const touchOriginY = useRef(0);
  const hasCompletedRef = useRef(false);
  const animFrameId = useRef(null);

  const targetProgressRef = useRef(0);
  const currentProgressRef = useRef(0);

  const completeIntro = () => {
    if (hasCompletedRef.current) return;
    hasCompletedRef.current = true;
    targetProgressRef.current = 1;
    currentProgressRef.current = 1;
    setRenderProgress(1);
    setIntroEnded(true);
    setTimeout(() => {
      if (onComplete) onComplete();
    }, 250);
  };

  // Floating ambient light specks canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    const particles = Array.from({ length: 45 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: Math.random() * 2.2 + 0.6,
      speedX: (Math.random() - 0.5) * 0.3,
      speedY: -(Math.random() * 0.4 + 0.15),
      alpha: Math.random() * 0.5 + 0.2,
    }));

    let phase = 0;
    const render = () => {
      ctx.clearRect(0, 0, width, height);
      phase += 0.008;

      particles.forEach((p) => {
        p.x += p.speedX + Math.sin(phase + p.y * 0.01) * 0.2;
        p.y += p.speedY;
        if (p.y < -10) {
          p.y = height + 10;
          p.x = Math.random() * width;
        }
        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 245, 220, ${p.alpha * (0.6 + 0.4 * Math.sin(phase * 2 + p.x))})`;
        ctx.shadowBlur = 6;
        ctx.shadowColor = 'rgba(255, 230, 160, 0.7)';
        ctx.fill();
      });

      // Video-smooth LERP physics engine
      currentProgressRef.current += (targetProgressRef.current - currentProgressRef.current) * 0.065;
      const current = currentProgressRef.current;
      setRenderProgress(current);

      if (current >= 0.985 && !introEnded) {
        setIntroEnded(true);
        setTimeout(() => {
          if (onComplete) onComplete();
        }, 600);
      }

      animFrameId.current = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      if (animFrameId.current) cancelAnimationFrame(animFrameId.current);
    };
  }, [introEnded, onComplete]);

  // Scroll wheel & touch swipe listeners
  useEffect(() => {
    if (introEnded) return;

    const handleWheel = (e) => {
      e.preventDefault();
      const delta = e.deltaY > 0 ? 0.04 : -0.04;
      targetProgressRef.current = Math.min(Math.max(targetProgressRef.current + delta, 0), 1);
    };

    const handleTouchStart = (e) => {
      touchStartY.current = e.touches[0].clientY;
      touchOriginY.current = e.touches[0].clientY;
    };

    const handleTouchMove = (e) => {
      if (!touchStartY.current) return;
      const touchY = e.touches[0].clientY;
      const diff = touchStartY.current - touchY;
      const totalSwipe = touchOriginY.current - touchY;

      // On phones, the prelude should never hold the page hostage. A normal
      // upward swipe takes the visitor straight to the portfolio.
      if (totalSwipe > 48) {
        e.preventDefault();
        completeIntro();
        return;
      }

      if (Math.abs(diff) > 6) {
        e.preventDefault();
        const delta = diff > 0 ? 0.05 : -0.05;
        targetProgressRef.current = Math.min(Math.max(targetProgressRef.current + delta, 0), 1);
        touchStartY.current = touchY;
      }
    };

    const el = containerRef.current;
    if (el) {
      el.addEventListener('wheel', handleWheel, { passive: false });
      el.addEventListener('touchstart', handleTouchStart, { passive: true });
      el.addEventListener('touchmove', handleTouchMove, { passive: false });
    }

    return () => {
      if (el) {
        el.removeEventListener('wheel', handleWheel);
        el.removeEventListener('touchstart', handleTouchStart);
        el.removeEventListener('touchmove', handleTouchMove);
      }
    };
  }, [introEnded, onComplete]);

  const skipIntro = () => {
    completeIntro();
  };

  const p = renderProgress;

  // Solid 100% Opaque Backdrop (No underlying text bleeding)
  let bgStyle = '#04060c';
  if (p < 0.22) {
    bgStyle = '#04060c';
  } else if (p < 0.55) {
    const t = (p - 0.22) / 0.33;
    const r = Math.round(4 + t * 106);
    const g = Math.round(6 + t * 47);
    const b = Math.round(12 + t * 75);
    bgStyle = `rgb(${r}, ${g}, ${b})`;
  } else if (p < 0.82) {
    const t = (p - 0.55) / 0.27;
    const r = Math.round(110 + t * 135);
    const g = Math.round(53 + t * 137);
    const b = Math.round(87 + t * 38);
    bgStyle = `rgb(${r}, ${g}, ${b})`;
  } else {
    const t = Math.min((p - 0.82) / 0.15, 1);
    const r = Math.round(245 + t * 10);
    const g = Math.round(190 + t * 65);
    const b = Math.round(125 + t * 130);
    bgStyle = `rgb(${r}, ${g}, ${b})`;
  }

  // Moon -> Sun Disc Transformation (Positioned lower so it never overlaps the quote text)
  const sunScale = p < 0.22 ? 0.35 + p * 0.8 : 0.52 + (p - 0.22) * 7.5;
  const sunY = p < 0.35 ? 58 - p * 50 : 40.5 - (p - 0.35) * 55;
  const sunGlow = p < 0.4 ? 24 + p * 100 : 64 + (p - 0.4) * 220;
  const sunOpacity = p > 0.84 ? Math.max(1 - (p - 0.84) * 6, 0) : 1;

  // Horizon Wave Layers
  const curve1Y = (p - 0.22) * -80;
  const curve2Y = (p - 0.22) * -120;
  const curve3Y = (p - 0.22) * -160;
  const curvesOpacity = p < 0.22 ? 0 : p > 0.82 ? Math.max(1 - (p - 0.82) * 5, 0) : Math.min((p - 0.22) * 4, 1);

  // Progressive 4-Quote Carousel Math
  // Quote 1: 100% VISIBLE ON PAGE LOAD (p = 0.0 -> 0.22)
  const q1Opacity = p < 0.16 ? 1 : Math.max(1 - (p - 0.16) * 14, 0);

  // Quote 2: 0.22 -> 0.46 (Twilight)
  const q2Opacity = p >= 0.18 && p < 0.44 ? Math.min((p - 0.18) * 10, Math.max(1 - (p - 0.36) * 10, 0)) : 0;

  // Quote 3: 0.44 -> 0.68 (Sunrise)
  const q3Opacity = p >= 0.42 && p < 0.68 ? Math.min((p - 0.42) * 10, Math.max(1 - (p - 0.60) * 10, 0)) : 0;

  // Quote 4: 0.68 -> 0.86 (Creation)
  const q4Opacity = p >= 0.66 && p < 0.84 ? Math.min((p - 0.66) * 10, Math.max(1 - (p - 0.78) * 10, 0)) : 0;

  // Scroll Indicator Prompt (100% visible on load, fades out as user progresses)
  const scrollPromptOpacity = Math.max(1 - p * 3, 0);

  // Frame 5 Name Reveal Overlay (0.84 -> 1.00)
  const nameProgress = Math.max((p - 0.82) / 0.16, 0);
  const nameOpacity = Math.min(nameProgress * 1.8, 1);
  const nameScale = 0.94 + Math.min(nameProgress, 1) * 0.06;
  const nameY = (1 - Math.min(nameProgress, 1)) * 25;

  if (introEnded) return null;

  return (
    <div
      ref={containerRef}
      className={`dawn-stage ${introEnded ? 'is-fading-out' : ''}`}
      style={{ backgroundColor: bgStyle }}
      onClick={() => {
        if (p < 0.92) {
          targetProgressRef.current = 0.95;
        }
      }}
    >
      {/* Light Dust Particle Canvas */}
      <canvas ref={canvasRef} className="dawn-particle-canvas" />

      {/* Top Header Navigation */}
      <div className="dawn-topbar">
        <span className="dawn-badge">
          <span className="dawn-dot" /> DAWN · Atmospheric Prelude
        </span>

        <button
          className="dawn-skip-btn"
          onClick={(e) => {
            e.stopPropagation();
            skipIntro();
          }}
          aria-label="Skip intro to portfolio"
        >
          Skip to Portfolio <ArrowRight size={14} />
        </button>
      </div>

      {/* FIXED BOTTOM SCROLL PROMPT (Always visible at start) */}
      <div
        className="dawn-bottom-scroll-prompt"
        style={{ opacity: scrollPromptOpacity }}
      >
        <span className="dawn-arrow">↓</span>
        <span>Scroll to step into the light</span>
      </div>

      {/* PROGRESSIVE 4-QUOTE CAROUSEL OVERLAYS (Positioned HIGH at top: 22% with z-index: 20 so sun NEVER covers text) */}

      {/* Quote 1 — Frame 1 (Night: 100% VISIBLE ON PAGE LOAD) */}
      <div
        className="dawn-text-overlay"
        style={{
          opacity: q1Opacity,
          transform: `translate3d(0, ${-p * 30}px, 0)`,
        }}
      >
        <span className="dawn-eyebrow">DAWN</span>
        <h2 className="dawn-heading">“In silence, a new journey begins...”</h2>
        <p className="dawn-sub-quote">静かな暗闇の中で</p>
      </div>

      {/* Quote 2 — Frame 2 (Twilight) */}
      <div
        className="dawn-text-overlay"
        style={{
          opacity: q2Opacity,
          transform: `translate3d(0, ${-(p - 0.22) * 40}px, 0)`,
        }}
      >
        <span className="dawn-eyebrow">TWILIGHT</span>
        <h2 className="dawn-heading">“As night yields to twilight, curiosity sparks light...”</h2>
        <p className="dawn-sub-quote">黄昏が光を宿す</p>
      </div>

      {/* Quote 3 — Frame 3 (Sunrise) */}
      <div
        className="dawn-text-overlay"
        style={{
          opacity: q3Opacity,
          transform: `translate3d(0, ${-(p - 0.44) * 40}px, 0)`,
        }}
      >
        <span className="dawn-eyebrow">SUNRISE</span>
        <h2 className="dawn-heading">“Every dawn brings new horizons waiting to be explored.”</h2>
        <p className="dawn-sub-quote">地平線を超えて</p>
      </div>

      {/* Quote 4 — Frame 4 (Creation) */}
      <div
        className="dawn-text-overlay"
        style={{
          opacity: q4Opacity,
          transform: `translate3d(0, ${-(p - 0.66) * 40}px, 0)`,
        }}
      >
        <span className="dawn-eyebrow">CREATION</span>
        <h2 className="dawn-heading">“Shaping ideas into purpose, technology into human connection.”</h2>
        <p className="dawn-sub-quote">未来を創る者</p>
      </div>

      {/* Moon -> Sun Glowing Disc Transformation */}
      <div
        className="dawn-sun-container"
        style={{
          transform: `translate3d(-50%, ${sunY}vh, 0) scale(${sunScale})`,
          opacity: sunOpacity,
        }}
      >
        <div
          className="dawn-sun-disc"
          style={{
            boxShadow: `0 0 ${sunGlow}px ${sunGlow / 2}px rgba(255, 230, 160, 0.85), inset 0 0 40px rgba(255, 255, 255, 0.95)`,
          }}
        />
        <div className="dawn-sun-rays" />
      </div>

      {/* Translucent Horizon Wave Layers */}
      <div className="dawn-horizon-viewport" style={{ opacity: curvesOpacity }}>
        <svg
          className="dawn-curve-layer layer-1"
          viewBox="0 0 1440 320"
          preserveAspectRatio="none"
          style={{ transform: `translate3d(0, ${curve1Y}px, 0)` }}
        >
          <defs>
            <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#2a1b4e" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#14102b" stopOpacity="0.95" />
            </linearGradient>
          </defs>
          <path
            fill="url(#grad1)"
            d="M0,160 C320,240 640,100 960,190 C1280,280 1440,140 1440,140 L1440,320 L0,320 Z"
          />
        </svg>

        <svg
          className="dawn-curve-layer layer-2"
          viewBox="0 0 1440 320"
          preserveAspectRatio="none"
          style={{ transform: `translate3d(0, ${curve2Y}px, 0)` }}
        >
          <defs>
            <linearGradient id="grad2" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#7a3468" stopOpacity="0.7" />
              <stop offset="100%" stopColor="#3d1e4e" stopOpacity="0.85" />
            </linearGradient>
          </defs>
          <path
            fill="url(#grad2)"
            d="M0,190 C400,110 720,260 1120,130 C1320,70 1440,180 1440,180 L1440,320 L0,320 Z"
          />
        </svg>

        <svg
          className="dawn-curve-layer layer-3"
          viewBox="0 0 1440 320"
          preserveAspectRatio="none"
          style={{ transform: `translate3d(0, ${curve3Y}px, 0)` }}
        >
          <defs>
            <linearGradient id="grad3" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#e88358" stopOpacity="0.6" />
              <stop offset="50%" stopColor="#c75472" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#542352" stopOpacity="0.8" />
            </linearGradient>
          </defs>
          <path
            fill="url(#grad3)"
            d="M0,220 C280,140 680,280 1080,180 C1280,130 1440,210 1440,210 L1440,320 L0,320 Z"
          />
        </svg>
      </div>

      {/* Frame 5 Name Reveal Overlay (0.84 -> 1.00) */}
      {p > 0.78 && (
        <div className="dawn-name-stage">
          <div
            className="dawn-name-card"
            style={{
              opacity: nameOpacity,
              transform: `translate3d(0, ${nameY}px, 0) scale(${nameScale})`,
            }}
          >
            <span className="dawn-name-eyebrow">PORTFOLIO</span>
            <h1 className="dawn-name-title">MERIN ELIZABETH EDGAR</h1>
            <div className="dawn-name-divider" />
            <p className="dawn-name-subtitle">Computer Science Engineer</p>
            <p className="dawn-name-sub">AI · Data · Software · Creative Technology</p>
          </div>
        </div>
      )}
    </div>
  );
}
