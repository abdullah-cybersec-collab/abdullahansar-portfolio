import { useEffect, useRef } from 'react';

interface NetworkNode {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  pulsePhase: number;
}

interface TrailDot {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  life: number;
  maxLife: number;
}

interface PulseRing {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
  lineWidth: number;
}

function createGlowSprite(size: number, stops: Array<[number, string]>): HTMLCanvasElement {
  const sprite = document.createElement('canvas');
  sprite.width = size;
  sprite.height = size;
  const sctx = sprite.getContext('2d');
  if (!sctx) return sprite;
  const half = size / 2;
  const grad = sctx.createRadialGradient(half, half, 0, half, half, half);
  for (const [offset, color] of stops) {
    grad.addColorStop(offset, color);
  }
  sctx.fillStyle = grad;
  sctx.fillRect(0, 0, size, size);
  return sprite;
}

/**
 * Lightweight, 60fps Crimson Obsidian constellation cursor & network.
 * Uses pre-rendered offscreen glow sprites, squared-distance checks,
 * capped DPR, batched strokes, and paused background frames to eliminate lag.
 */
export default function CyberCursorNetwork() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canUseFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!canUseFinePointer || prefersReduced) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    document.documentElement.classList.add('custom-cyber-cursor');

    // Pre-render glow textures once so we never allocate RadialGradients per frame
    const nodeGlowSprite = createGlowSprite(64, [
      [0, 'rgba(255, 46, 77, 0.55)'],
      [0.45, 'rgba(255, 46, 77, 0.16)'],
      [1, 'rgba(255, 46, 77, 0)'],
    ]);

    const cursorAuraSprite = createGlowSprite(128, [
      [0, 'rgba(255, 46, 77, 0.34)'],
      [0.5, 'rgba(255, 46, 77, 0.09)'],
      [1, 'rgba(255, 46, 77, 0)'],
    ]);

    const orbSprite = createGlowSprite(48, [
      [0, '#fff5f7'],
      [0.35, 'rgba(255, 77, 103, 0.92)'],
      [1, 'rgba(255, 46, 77, 0)'],
    ]);

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 1.25);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 1.25);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const createNodeCount = () => Math.min(Math.max(Math.floor((width * height) / 48000), 20), 36);
    let nodes: NetworkNode[] = [];
    const initNodes = () => {
      const count = createNodeCount();
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.42,
        vy: (Math.random() - 0.5) * 0.42,
        radius: 1.5 + Math.random() * 2.0,
        alpha: 0.38 + Math.random() * 0.42,
        pulsePhase: Math.random() * Math.PI * 2,
      }));
    };
    initNodes();

    const mouse = {
      x: width / 2,
      y: height / 2,
      active: false,
      down: false,
      hoveringInteractive: false,
      lastX: width / 2,
      lastY: height / 2,
      distanceAccum: 0,
    };

    const ringPos = {
      x: width / 2,
      y: height / 2,
      radius: 19,
    };

    const trails: TrailDot[] = [];
    const ripples: PulseRing[] = [];
    let lastTarget: EventTarget | null = null;

    const spawnRipple = (x: number, y: number, maxRadius: number, alpha: number, lineWidth = 1.15) => {
      if (ripples.length >= 8) ripples.shift();
      ripples.push({ x, y, radius: 6, maxRadius, alpha, lineWidth });
    };

    const checkInteractive = (target: EventTarget | null) => {
      if (!(target instanceof Element)) return false;
      return Boolean(
        target.closest('a, button, input, textarea, select, [role="button"], label, .spotlight-card')
      );
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const dx = e.clientX - mouse.lastX;
      const dy = e.clientY - mouse.lastY;
      const distSq = dx * dx + dy * dy;

      if (!mouse.active) {
        ringPos.x = e.clientX;
        ringPos.y = e.clientY;
        mouse.active = true;
      }

      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.lastX = e.clientX;
      mouse.lastY = e.clientY;

      if (e.target !== lastTarget) {
        lastTarget = e.target;
        mouse.hoveringInteractive = checkInteractive(e.target);
      }

      if (distSq > 16) {
        const dist = Math.sqrt(distSq);
        mouse.distanceAccum += dist;
        if (trails.length >= 26) trails.shift();
        trails.push({
          x: e.clientX + (Math.random() - 0.5) * 3,
          y: e.clientY + (Math.random() - 0.5) * 3,
          vx: -dx * 0.03 + (Math.random() - 0.5) * 0.3,
          vy: -dy * 0.03 + (Math.random() - 0.5) * 0.3,
          radius: 1.6 + Math.min(dist * 0.07, 1.8),
          life: 0,
          maxLife: 24 + Math.random() * 14,
        });

        if (mouse.distanceAccum > 105) {
          mouse.distanceAccum = 0;
          spawnRipple(e.clientX, e.clientY, 82 + Math.random() * 48, 0.34, 1.0);
        }
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      mouse.down = true;
      spawnRipple(e.clientX, e.clientY, 120, 0.65, 1.4);
      for (let i = 0; i < 5; i++) {
        const angle = (Math.PI * 2 * i) / 5 + Math.random() * 0.35;
        const speed = 1.4 + Math.random() * 1.6;
        if (trails.length >= 28) trails.shift();
        trails.push({
          x: e.clientX,
          y: e.clientY,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          radius: 2 + Math.random() * 1.2,
          life: 0,
          maxLife: 28,
        });
      }
    };

    const onPointerUp = () => {
      mouse.down = false;
    };

    const onMouseLeave = () => {
      mouse.active = false;
    };

    let resizeTimer = 0;
    const onResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        resize();
        initNodes();
      }, 150);
    };

    let paused = document.hidden;
    let rafId = 0;
    let tick = 0;

    const CONNECT_DIST_NODE = 140;
    const CONNECT_DIST_NODE_SQ = CONNECT_DIST_NODE * CONNECT_DIST_NODE;
    const CONNECT_DIST_MOUSE = 205;
    const CONNECT_DIST_MOUSE_SQ = CONNECT_DIST_MOUSE * CONNECT_DIST_MOUSE;

    const render = () => {
      if (paused) {
        rafId = 0;
        return;
      }

      tick += 0.025;
      ctx.clearRect(0, 0, width, height);

      // Move nodes + compute cursor distance squared once per node
      const mx = mouse.x;
      const my = mouse.y;
      const active = mouse.active;
      const distMouseSq = new Float32Array(nodes.length);

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        n.x += n.vx;
        n.y += n.vy;

        if (n.x < -10) n.x = width + 10;
        else if (n.x > width + 10) n.x = -10;
        if (n.y < -10) n.y = height + 10;
        else if (n.y > height + 10) n.y = -10;

        if (active) {
          const dx = mx - n.x;
          const dy = my - n.y;
          const dSq = dx * dx + dy * dy;
          distMouseSq[i] = dSq;
          if (dSq < CONNECT_DIST_MOUSE_SQ && dSq > 784) {
            const inv = 0.22 / Math.sqrt(dSq);
            n.x += dx * inv;
            n.y += dy * inv;
          }
        } else {
          distMouseSq[i] = Infinity;
        }
      }

      // Batch ambient node-to-node links into 2 strokes (far vs near cursor)
      ctx.beginPath();
      let hasNear = false;
      const nearPath: Array<[number, number, number, number]> = [];

      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        const aNear = distMouseSq[i] < CONNECT_DIST_MOUSE_SQ;
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          if (dx * dx + dy * dy > CONNECT_DIST_NODE_SQ) continue;

          if (aNear || distMouseSq[j] < CONNECT_DIST_MOUSE_SQ) {
            hasNear = true;
            nearPath.push([a.x, a.y, b.x, b.y]);
          } else {
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
          }
        }
      }
      ctx.strokeStyle = 'rgba(255, 46, 77, 0.08)';
      ctx.lineWidth = 0.7;
      ctx.stroke();

      if (hasNear) {
        ctx.beginPath();
        for (let k = 0; k < nearPath.length; k++) {
          const seg = nearPath[k];
          ctx.moveTo(seg[0], seg[1]);
          ctx.lineTo(seg[2], seg[3]);
        }
        ctx.strokeStyle = 'rgba(255, 46, 77, 0.30)';
        ctx.lineWidth = 0.95;
        ctx.stroke();
      }

      // Draw node-to-cursor web lines & glowing nodes using cached glow sprite
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        const dSq = distMouseSq[i];
        const connected = active && dSq < CONNECT_DIST_MOUSE_SQ;

        if (connected) {
          const dist = Math.sqrt(dSq);
          const alpha = (1 - dist / CONNECT_DIST_MOUSE) * 0.62;
          ctx.beginPath();
          ctx.moveTo(n.x, n.y);
          ctx.lineTo(mx, my);
          ctx.strokeStyle = `rgba(255, 90, 115, ${alpha.toFixed(2)})`;
          ctx.lineWidth = 1.05;
          ctx.stroke();
        }

        const pulse = 0.85 + Math.sin(tick * 2 + n.pulsePhase) * 0.2;
        const drawRadius = n.radius * (connected ? 1.5 : pulse);

        if (connected) {
          const glowSize = drawRadius * 8.5;
          ctx.drawImage(nodeGlowSprite, n.x - glowSize * 0.5, n.y - glowSize * 0.5, glowSize, glowSize);
        }

        ctx.beginPath();
        ctx.arc(n.x, n.y, drawRadius, 0, Math.PI * 2);
        ctx.fillStyle = connected
          ? 'rgba(255, 138, 156, 0.92)'
          : `rgba(255, 46, 77, ${(n.alpha * 0.52).toFixed(2)})`;
        ctx.fill();
      }

      // Expanding concentric radar pulse ripples
      for (let i = ripples.length - 1; i >= 0; i--) {
        const r = ripples[i];
        r.radius += (r.maxRadius - r.radius) * 0.06 + 0.9;
        r.alpha *= 0.935;
        if (r.alpha < 0.015 || r.radius >= r.maxRadius) {
          ripples.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(255, 77, 103, ${r.alpha.toFixed(2)})`;
        ctx.lineWidth = r.lineWidth;
        ctx.stroke();
      }

      // Breadcrumb trail dots
      for (let i = trails.length - 1; i >= 0; i--) {
        const t = trails[i];
        t.life += 1;
        t.x += t.vx;
        t.y += t.vy;
        const progress = t.life / t.maxLife;
        if (progress >= 1) {
          trails.splice(i, 1);
          continue;
        }
        const alpha = (1 - progress) * 0.68;
        const radius = t.radius * (1 - progress * 0.5);

        ctx.beginPath();
        ctx.arc(t.x, t.y, radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 118, 138, ${alpha.toFixed(2)})`;
        ctx.fill();
      }

      // Lagging outer cursor ring & glowing core orb
      if (active) {
        ringPos.x += (mx - ringPos.x) * 0.18;
        ringPos.y += (my - ringPos.y) * 0.18;

        const targetRingRadius = mouse.down ? 14 : mouse.hoveringInteractive ? 28 : 19;
        ringPos.radius += (targetRingRadius - ringPos.radius) * 0.2;

        // Cached outer soft aura sprite
        const auraSize = ringPos.radius * 4.8;
        ctx.drawImage(cursorAuraSprite, mx - auraSize * 0.5, my - auraSize * 0.5, auraSize, auraSize);

        // Trailing outer ring
        ctx.beginPath();
        ctx.arc(ringPos.x, ringPos.y, ringPos.radius, 0, Math.PI * 2);
        ctx.strokeStyle = mouse.hoveringInteractive
          ? 'rgba(255, 130, 148, 0.92)'
          : 'rgba(255, 46, 77, 0.72)';
        ctx.lineWidth = mouse.hoveringInteractive ? 1.8 : 1.3;
        ctx.stroke();

        // Crosshair ticks when hovering interactive items
        if (mouse.hoveringInteractive) {
          const tickInner = ringPos.radius + 2;
          const tickOuter = ringPos.radius + 8;
          ctx.beginPath();
          for (let a = 0; a < 4; a++) {
            const angle = tick * 0.6 + (a * Math.PI) / 2;
            const cos = Math.cos(angle);
            const sin = Math.sin(angle);
            ctx.moveTo(ringPos.x + cos * tickInner, ringPos.y + sin * tickInner);
            ctx.lineTo(ringPos.x + cos * tickOuter, ringPos.y + sin * tickOuter);
          }
          ctx.strokeStyle = 'rgba(255, 107, 127, 0.85)';
          ctx.lineWidth = 1.2;
          ctx.stroke();
        }

        // Cached glowing core orb (replaces arrow cursor)
        const orbSize = mouse.down ? 22 : mouse.hoveringInteractive ? 30 : 26;
        ctx.drawImage(orbSprite, mx - orbSize * 0.5, my - orbSize * 0.5, orbSize, orbSize);
      }

      rafId = window.requestAnimationFrame(render);
    };

    const onVisibilityChange = () => {
      paused = document.hidden;
      if (!paused && !rafId) {
        rafId = window.requestAnimationFrame(render);
      }
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('pointerup', onPointerUp, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);
    document.addEventListener('visibilitychange', onVisibilityChange);
    window.addEventListener('resize', onResize, { passive: true });

    rafId = window.requestAnimationFrame(render);

    return () => {
      window.clearTimeout(resizeTimer);
      if (rafId) window.cancelAnimationFrame(rafId);
      document.documentElement.classList.remove('custom-cyber-cursor');
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      document.removeEventListener('mouseleave', onMouseLeave);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[9999]"
    />
  );
}
