import { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';

export function CinematicIntro({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [doorOpen, setDoorOpen] = useState(false);
  const [blackScreen, setBlackScreen] = useState(false);
  const [showName, setShowName] = useState(false);
  const [introEnded, setIntroEnded] = useState(false);

  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const touchStartY = useRef(0);
  const animFrameId = useRef(null);

  // Floating ambient pollen/sunlight particles canvas animation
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

    const particles = Array.from({ length: 50 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: Math.random() * 2.5 + 0.8,
      speedX: (Math.random() - 0.3) * 0.4,
      speedY: -(Math.random() * 0.5 + 0.2),
      alpha: Math.random() * 0.6 + 0.2,
    }));

    let phase = 0;
    const render = () => {
      ctx.clearRect(0, 0, width, height);
      phase += 0.008;

      particles.forEach((p) => {
        p.x += p.speedX + Math.sin(phase + p.y * 0.008) * 0.3;
        p.y += p.speedY;
        if (p.y < -10) {
          p.y = height + 10;
          p.x = Math.random() * width;
        }
        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 245, 210, ${p.alpha * (0.7 + 0.3 * Math.sin(phase * 2 + p.x))})`;
        ctx.shadowBlur = 8;
        ctx.shadowColor = 'rgba(255, 230, 150, 0.8)';
        ctx.fill();
      });

      animFrameId.current = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      if (animFrameId.current) cancelAnimationFrame(animFrameId.current);
    };
  }, []);

  // Trigger door open & black screen sequence
  const triggerDoorSequence = () => {
    if (doorOpen) return;
    setDoorOpen(true);

    // Light flash & door swing
    setTimeout(() => {
      setBlackScreen(true);

      // Brief pause on black screen (0.5s)
      setTimeout(() => {
        setShowName(true);

        // Hold name reveal for ~1.5s then fade to portfolio
        setTimeout(() => {
          setIntroEnded(true);
          setTimeout(() => {
            if (onComplete) onComplete();
          }, 600);
        }, 1500);
      }, 500);
    }, 750);
  };

  // Scroll listener for continuous progress (0.0 -> 1.0)
  useEffect(() => {
    if (doorOpen || blackScreen || introEnded) return;

    let targetProgress = progress;

    const handleWheel = (e) => {
      e.preventDefault();
      const delta = e.deltaY > 0 ? 0.06 : -0.06;
      targetProgress = Math.min(Math.max(targetProgress + delta, 0), 1);
      setProgress(targetProgress);

      if (targetProgress >= 0.88) {
        triggerDoorSequence();
      }
    };

    const handleTouchStart = (e) => {
      touchStartY.current = e.touches[0].clientY;
    };

    const handleTouchMove = (e) => {
      if (!touchStartY.current) return;
      const touchY = e.touches[0].clientY;
      const diff = touchStartY.current - touchY;
      if (Math.abs(diff) > 8) {
        e.preventDefault();
        const delta = diff > 0 ? 0.08 : -0.08;
        targetProgress = Math.min(Math.max(targetProgress + delta, 0), 1);
        setProgress(targetProgress);
        touchStartY.current = touchY;

        if (targetProgress >= 0.88) {
          triggerDoorSequence();
        }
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
  }, [progress, doorOpen, blackScreen, introEnded]);

  const skipIntro = () => {
    setDoorOpen(true);
    setBlackScreen(true);
    setShowName(true);
    setIntroEnded(true);
    if (onComplete) onComplete();
  };

  // Camera zoom math: Seamless zoom directly toward the central rustic wooden door
  const cameraScale = 1 + progress * 1.85;
  const cameraY = progress * -18;
  const quoteOpacity = Math.max(1 - progress * 2.5, 0);

  if (introEnded) return null;

  return (
    <div
      ref={containerRef}
      className={`cinematic-intro-stage ${blackScreen ? 'is-black' : ''} ${introEnded ? 'is-fading-out' : ''}`}
      onClick={() => {
        if (!doorOpen && progress < 0.88) {
          setProgress(0.9);
          triggerDoorSequence();
        }
      }}
    >
      {/* Canvas for ambient pollen/dust particles */}
      <canvas ref={canvasRef} className="particle-canvas" />

      {/* Top Header Actions */}
      <div className="intro-topbar">
        <span className="intro-badge">
          <span className="intro-dot" /> Cinematic Portfolio Intro
        </span>

        <button
          className="skip-button"
          onClick={(e) => {
            e.stopPropagation();
            skipIntro();
          }}
          aria-label="Skip intro to portfolio"
        >
          Skip Intro <ArrowRight size={14} />
        </button>
      </div>

      {/* SCENE 1 & 2: MASTERPIECE LANDSCAPE & CAMERA ZOOM */}
      {!blackScreen && (
        <div className="parallax-viewport">
          {/* Masterpiece Anime Background Layer */}
          <div
            className="parallax-layer layer-masterpiece"
            style={{
              transform: `translate3d(0, ${cameraY}%, 0) scale(${cameraScale})`,
              backgroundImage: `url('/images/cinematic_masterpiece.jpg')`,
            }}
          />

          {/* Subtitle Text Overlay */}
          <div
            className="quote-overlay"
            style={{ opacity: quoteOpacity, transform: `translate3d(0, ${-progress * 40}px, 0)` }}
          >
            <p className="jp-subtext">新しい旅が始まる</p>
            <h2 className="quote-text">“Somewhere, a new journey begins.”</h2>
            <div className="scroll-indicator">
              <span className="scroll-arrow">↓</span>
              <span>Scroll to step forward</span>
            </div>
          </div>

          {/* Glowing Golden Light Beam & Flash on Door Arrival */}
          <div className={`light-flash-overlay ${doorOpen ? 'flash-active' : ''}`} />
        </div>
      )}

      {/* SCENE 3: BLACK SCREEN & NAME REVEAL */}
      {blackScreen && (
        <div className="black-screen-stage">
          <div className={`name-card ${showName ? 'name-visible' : ''}`}>
            <span className="cinematic-eyebrow">PORTFOLIO</span>
            <h1 className="cinematic-name">MERIN ELIZABETH EDGAR</h1>
            <div className="cinematic-divider" />
            <p className="cinematic-title">Computer Science Engineering Student</p>
            <p className="cinematic-sub">AI · Data · Software · Creative Technology</p>
          </div>
        </div>
      )}
    </div>
  );
}
