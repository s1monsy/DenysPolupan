export interface SwarmPoint {
  x: number;
  y: number;
  radius: number;
  color: string;
}

export type SwarmKind = "stack" | "clock" | "globe";

interface Region {
  anchor: HTMLElement;
  width: number;
  height: number;
  kind: SwarmKind;
  points: SwarmPoint[];
  particles: Particle[];
  rect: DOMRect | null;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  phase: number;
  angle: number;
  radius: number;
  alpha: number;
  ambient: boolean;
  region: Region | null;
  target?: SwarmPoint;
}

export type SwarmRegions = Map<HTMLElement, Region>;

export function registerSwarm(regions: SwarmRegions, anchor: HTMLElement, width: number, height: number, kind: SwarmKind) {
  const region: Region = { anchor, width, height, kind, points: [], particles: [], rect: null };
  regions.set(anchor, region);
  return {
    setTargets(points: SwarmPoint[]) { region.points = points; },
    destroy() { regions.delete(anchor); },
  };
}

export function startSharedSwarm(canvas: HTMLCanvasElement, regions: SwarmRegions) {
  const drawingContext = canvas.getContext("2d");
  if (!drawingContext) return;
  const context = drawingContext;
  const random = Math.random;
  const tau = Math.PI * 2;
  const pool: Particle[] = Array.from({ length: 4600 }, (_, index) => ({
    x: random() * innerWidth, y: random() * innerHeight,
    vx: 0, vy: 0, phase: random() * tau, angle: random() * tau,
    radius: .48 + random() * .78, alpha: 0, ambient: index < 340, region: null,
  }));
  let frame = 0;
  let last = 0;
  let pointer: { x: number; y: number; speed: number } | null = null;
  let wave: { x: number; y: number; start: number } | null = null;
  let width = 0;
  let height = 0;
  let zones: { rect: DOMRect; color: string }[] = [];
  let zoneTime = 0;
  let dark = false;

  function resize() {
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    const ratio = Math.min(devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
  }

  function release(particle: Particle) {
    particle.region = null;
    particle.target = undefined;
    particle.angle = Math.atan2(particle.vy, particle.vx) + (random() - .5);
  }

  function recycle(particle: Particle) {
    release(particle);
    particle.x = random() * width;
    particle.y = random() * height;
    particle.vx = 0;
    particle.vy = 0;
    particle.alpha = 0;
  }

  function updateRegions() {
    for (const particle of pool) {
      if (particle.region && regions.get(particle.region.anchor) !== particle.region) recycle(particle);
    }
    for (const [anchor, region] of regions) {
      const rect = anchor.getBoundingClientRect();
      const visible = rect.width > 0 && rect.bottom > 0 && rect.top < height;
      if (!visible) {
        region.particles.splice(0).forEach(recycle);
        region.rect = null;
        continue;
      }
      if (region.particles.length > region.points.length) {
        region.particles.splice(region.points.length).forEach(release);
      }
      if (region.rect) {
        const previous = region.rect;
        const scaleX = region.kind === "clock" ? rect.width / previous.width : 1;
        const scaleY = region.kind === "clock" && previous.height ? rect.height / previous.height : 1;
        for (const particle of region.particles) {
          particle.x = rect.left + (particle.x - previous.left) * scaleX;
          particle.y = rect.top + (particle.y - previous.top) * scaleY;
        }
      }
      region.rect = rect;
      if (region.particles.length < region.points.length) {
        const x = rect.left + rect.width / 2;
        const y = rect.top + rect.height / 2;
        const distance = (p: Particle) => (p.x - x) ** 2 + (p.y - y) ** 2;
        const available = pool.filter(p => !p.region)
          .sort((a, b) => distance(a) - distance(b))
          .slice(0, region.points.length - region.particles.length);
        available.sort((a, b) => a.x - b.x);
        for (const particle of available) {
          if (region.kind === "clock") {
            const point = region.points[region.particles.length];
            particle.x = rect.left + point.x * rect.width / region.width;
            particle.y = rect.top + point.y * rect.height / region.height;
            particle.vx = 0;
            particle.vy = 0;
            particle.alpha = 1;
          }
          particle.region = region;
          region.particles.push(particle);
        }
      }
      region.particles.forEach((particle, index) => { particle.target = region.points[index]; });
    }
  }

  function backdropColor(particle: Particle) {
    const zone = zones.find(({ rect }) => particle.x >= rect.left && particle.x <= rect.right &&
      particle.y >= rect.top && particle.y <= rect.bottom);
    return zone?.color ?? (dark ? "#b8c9ff" : "#2d43cf");
  }

  function draw(now: number) {
    frame = requestAnimationFrame(draw);
    const dt = last ? Math.min(2, (now - last) / (1000 / 60)) : 1;
    last = now;
    if (now - zoneTime > 120 || !zoneTime) {
      dark = document.documentElement.classList.contains("dark");
      zones = [...document.querySelectorAll(".hero, .site-footer, .about-stack, .about-location, .site-footer-intro")]
        .reverse().map(element => ({
          rect: element.getBoundingClientRect(),
          color: element.matches(".site-footer") ? "#253714" : "#dbe6ff",
        }));
      zoneTime = now;
    }
    const waveAge = wave ? now - wave.start : 0;
    if (waveAge > 620) wave = null;
    updateRegions();
    context.clearRect(0, 0, width, height);
    for (const particle of pool) {
      const { region } = particle;
      const point = particle.target;
      let alpha = .28 + Math.sin(particle.phase) * .15;
      let color: string | undefined;
      let radius = particle.radius;
      if (region?.rect && point) {
        const rect = region.rect;
        const x = rect.left + point.x * rect.width / region.width;
        const y = rect.top + point.y * rect.height / region.height;
        const jitter = region.kind === "clock" ? .45 : 1.1;
        particle.vx += (x - particle.x + Math.sin(now * .002 + particle.phase) * jitter) * .022 * dt;
        particle.vy += (y - particle.y + Math.cos(now * .0016 + particle.phase) * jitter) * .022 * dt;
        alpha = .98;
        color = point.color;
        radius = Math.max(.6, point.radius * rect.width / region.width);
      } else {
        if (!particle.ambient && particle.alpha < .015) continue;
        particle.angle += Math.sin(now * .00065 + particle.phase) * .019 * dt;
        particle.vx += Math.cos(particle.angle) * .10 * dt;
        particle.vy += Math.sin(particle.angle) * .10 * dt;
        if (!particle.ambient) alpha = 0;
      }

      if (pointer) {
        const x = particle.x - pointer.x;
        const y = particle.y - pointer.y;
        const distance = Math.hypot(x, y);
        const reach = region?.kind === "clock" ? 35 : 65;
        if (distance > 0 && distance < reach) {
          const force = (1 - distance / reach) ** 1.5;
          const power = region?.kind === "clock" ? .65 : 2.6;
          particle.vx += (x / distance * power - y / distance * pointer.speed) * force * dt;
          particle.vy += (y / distance * power + x / distance * pointer.speed) * force * dt;
        }
      }
      if (wave) {
        const x = particle.x - wave.x;
        const y = particle.y - wave.y;
        const distance = Math.hypot(x, y);
        const band = 1 - Math.abs(distance - waveAge * .49) / 32;
        if (distance > 0 && band > 0) {
          const force = band * Math.exp(-distance / 155) * (region?.kind === "clock" ? .55 : 2.45);
          particle.vx += x / distance * force * dt;
          particle.vy += y / distance * force * dt;
        }
      }
      const friction = (region ? .84 : .94) ** dt;
      particle.vx *= friction;
      particle.vy *= friction;
      particle.x += particle.vx * dt;
      particle.y += particle.vy * dt;
      particle.alpha += (alpha - particle.alpha) * (1 - .91 ** dt);
      if (!region) {
        particle.x = (particle.x + width) % width;
        particle.y = (particle.y + height) % height;
      }
      if (particle.alpha < .015 || particle.x < 0 || particle.x > width || particle.y < 0 || particle.y > height) continue;
      context.globalAlpha = particle.alpha;
      context.fillStyle = color ?? backdropColor(particle);
      context.beginPath();
      context.arc(particle.x, particle.y, radius, 0, tau);
      context.fill();
    }
    if (pointer) pointer.speed *= .85 ** dt;
  }

  function move(event: PointerEvent) {
    if (event.pointerType === "touch") return;
    const { clientX: x, clientY: y } = event;
    const speed = pointer ? Math.min(1.1, Math.hypot(x - pointer.x, y - pointer.y) * .065) : 0;
    pointer = { x, y, speed };
  }
  function leave() { pointer = null; }
  function pulse(event: PointerEvent) {
    if (event.button === 0 && event.pointerType !== "touch") {
      wave = { x: event.clientX, y: event.clientY, start: performance.now() };
    }
  }
  function visibility() {
    cancelAnimationFrame(frame);
    last = 0;
    if (!document.hidden) frame = requestAnimationFrame(draw);
  }
  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  document.addEventListener("pointermove", move, { passive: true });
  document.addEventListener("pointerdown", pulse, { passive: true });
  document.documentElement.addEventListener("pointerleave", leave);
  document.addEventListener("visibilitychange", visibility);
  resize();
  visibility();
  return () => {
    observer.disconnect();
    cancelAnimationFrame(frame);
    document.removeEventListener("pointermove", move);
    document.removeEventListener("pointerdown", pulse);
    document.documentElement.removeEventListener("pointerleave", leave);
    document.removeEventListener("visibilitychange", visibility);
  };
}
