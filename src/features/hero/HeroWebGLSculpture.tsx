import { useEffect, useRef, useState } from 'react';
import { SculptureFallback } from '@/features/hero/SculptureFallback';
import { useReducedMotion } from '@/hooks/useReducedMotion';

const VERTEX_SHADER_SRC = `
  attribute vec2 aPosition;
  varying vec2 vUv;
  void main() {
    vUv = aPosition * 0.5 + 0.5;
    gl_Position = vec4(aPosition, 0.0, 1.0);
  }
`;

// Custom procedural SDF raymarched liquid-prism sculpture in Midnight Plum, Electric Coral, Digital Lavender & Acid Lime
const FRAGMENT_SHADER_SRC = `
  precision mediump float;

  varying vec2 vUv;
  uniform float uTime;
  uniform vec2 uResolution;
  uniform vec2 uPointer;
  uniform float uIsMobile;

  mat2 rot(float a) {
    float s = sin(a), c = cos(a);
    return mat2(c, -s, s, c);
  }

  float smin(float a, float b, float k) {
    float h = clamp(0.5 + 0.5 * (b - a) / k, 0.0, 1.0);
    return mix(b, a, h) - k * h * (1.0 - h);
  }

  float sdTorus(vec3 p, vec2 t) {
    vec2 q = vec2(length(p.xz) - t.x, p.y);
    return length(q) - t.y;
  }

  float sdOctahedron(vec3 p, float s) {
    p = abs(p);
    return (p.x + p.y + p.z - s) * 0.57735027;
  }

  float map(vec3 p) {
    // Interactive pointer-driven + organic slow rotation
    p.xz *= rot(uTime * 0.28 + uPointer.x * 1.15);
    p.yz *= rot(uTime * 0.19 - uPointer.y * 0.85);

    // Twisted sculptural ribbon torus
    vec3 tp = p;
    tp.xy *= rot(tp.z * 1.35 + sin(uTime * 0.65) * 0.5);
    float dTorus = sdTorus(tp, vec2(0.82, 0.27 + 0.04 * sin(tp.x * 4.0 + uTime)));

    // Sculpted faceted inner crystal morphing inside the ribbon
    vec3 cp = p;
    cp.xz *= rot(-uTime * 0.45);
    cp.xy *= rot(uTime * 0.35);
    float dCrystal = sdOctahedron(cp, 0.72 + 0.06 * sin(uTime * 1.1));

    // Orbiting liquid satellite droplets
    vec3 s1 = p - vec3(sin(uTime * 0.85) * 1.05, cos(uTime * 0.65) * 0.62, cos(uTime * 0.85) * 0.85);
    float dSat1 = length(s1) - 0.23;

    vec3 s2 = p - vec3(cos(uTime * 0.7 + 2.1) * 0.98, sin(uTime * 0.9) * 0.72, sin(uTime * 0.7 + 1.4) * 0.9);
    float dSat2 = length(s2) - 0.17;

    float body = smin(dTorus, dCrystal, 0.34);
    body = smin(body, dSat1, 0.26);
    body = smin(body, dSat2, 0.24);

    // Subtle tactile surface ripple
    body += 0.018 * sin(p.x * 6.5 + uTime) * cos(p.y * 6.5 - uTime * 0.8);
    return body;
  }

  vec3 calcNormal(vec3 p) {
    vec2 e = vec2(0.0025, -0.0025);
    return normalize(
      e.xyy * map(p + e.xyy) +
      e.yyx * map(p + e.yyx) +
      e.yxy * map(p + e.yxy) +
      e.xxx * map(p + e.xxx)
    );
  }

  void main() {
    vec2 uv = (gl_FragCoord.xy - 0.5 * uResolution.xy) / min(uResolution.x, uResolution.y);

    vec3 ro = vec3(0.0, 0.0, 3.95);
    vec3 rd = normalize(vec3(uv, -1.55));

    float t = 0.0;
    bool hit = false;
    int maxSteps = uIsMobile > 0.5 ? 48 : 68;

    for (int i = 0; i < 68; i++) {
      if (i >= maxSteps) break;
      vec3 pos = ro + rd * t;
      float d = map(pos);
      if (d < 0.0022) {
        hit = true;
        break;
      }
      if (t > 6.5) break;
      t += d * 0.92;
    }

    // Transparent background so page atmosphere shines through cleanly
    vec3 col = vec3(0.0);
    float alpha = 0.0;

    // Subtle soft ambient aura behind sculpture
    float radial = length(uv);
    float aura = smoothstep(0.68, 0.08, radial) * 0.22;
    vec3 auraCol = mix(vec3(0.655, 0.545, 0.980), vec3(1.0, 0.376, 0.290), uv.x + 0.5);
    col += auraCol * aura;
    alpha = max(alpha, aura);

    if (hit) {
      vec3 pos = ro + rd * t;
      vec3 n = calcNormal(pos);
      vec3 viewDir = -rd;

      // Brand-calibrated 3-point creative studio lighting
      vec3 coral = vec3(1.0, 0.376, 0.290);      // #FF604A
      vec3 lavender = vec3(0.655, 0.545, 0.980); // #A78BFA
      vec3 lime = vec3(0.847, 1.0, 0.392);       // #D8FF64
      vec3 plum = vec3(0.090, 0.075, 0.149);     // #171326

      vec3 l1 = normalize(vec3(1.6, 1.4, 2.0));
      vec3 l2 = normalize(vec3(-1.8, -0.8, 1.2));
      vec3 l3 = normalize(vec3(0.2, 1.9, -1.4));

      float diff1 = max(dot(n, l1), 0.0);
      float diff2 = max(dot(n, l2), 0.0);
      float diff3 = max(dot(n, l3), 0.0);

      vec3 h1 = normalize(l1 + viewDir);
      float spec1 = pow(max(dot(n, h1), 0.0), 34.0);

      float fresnel = pow(1.0 - max(dot(n, viewDir), 0.0), 2.8);

      // Iridescent palette shift across surface normals
      vec3 baseTone = mix(plum * 1.45, lavender * 0.72, 0.5 + 0.5 * n.y);
      baseTone = mix(baseTone, coral * 0.85, smoothstep(-0.2, 0.9, n.x) * 0.65);

      col = baseTone * (0.34 + 0.72 * diff1);
      col += coral * diff1 * 0.42;
      col += lavender * diff2 * 0.48;
      col += lime * (diff3 * 0.35 + fresnel * 0.82);
      col += vec3(1.0, 0.96, 0.92) * spec1 * 0.72;

      // Subtle rim crispness & gentle tone mapping
      col = col / (1.0 + col * 0.28);
      col = pow(col, vec3(0.94));
      alpha = 1.0;
    }

    gl_FragColor = vec4(col, alpha);
  }
`;

function compileShader(
  gl: WebGLRenderingContext,
  type: number,
  source: string,
): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

export default function HeroWebGLSculpture() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const [webglFailed, setWebglFailed] = useState(false);

  const pointerTarget = useRef({ x: 0, y: 0 });
  const pointerCurrent = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (reducedMotion || webglFailed) return;
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const gl = canvas.getContext('webgl', {
      alpha: true,
      antialias: false,
      powerPreference: 'default',
      premultipliedAlpha: false,
    });

    if (!gl) {
      setWebglFailed(true);
      return;
    }

    const vs = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER_SRC);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER_SRC);
    if (!vs || !fs) {
      setWebglFailed(true);
      return;
    }

    const program = gl.createProgram();
    if (!program) {
      setWebglFailed(true);
      return;
    }

    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      setWebglFailed(true);
      return;
    }

    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW,
    );

    const posLoc = gl.getAttribLocation(program, 'aPosition');
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    const uTime = gl.getUniformLocation(program, 'uTime');
    const uResolution = gl.getUniformLocation(program, 'uResolution');
    const uPointer = gl.getUniformLocation(program, 'uPointer');
    const uIsMobile = gl.getUniformLocation(program, 'uIsMobile');

    const isMobile = window.matchMedia('(max-width: 767px), (pointer: coarse)').matches;
    gl.uniform1f(uIsMobile, isMobile ? 1.0 : 0.0);

    const resize = () => {
      const rect = container.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.15 : 1.5);
      const w = Math.max(1, Math.floor(rect.width * dpr));
      const h = Math.max(1, Math.floor(rect.height * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
      }
    };

    resize();
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);

    let isVisible = true;
    const visibilityObserver = new IntersectionObserver(
      (entries) => {
        isVisible = Boolean(entries[0]?.isIntersecting);
      },
      { threshold: 0.05 },
    );
    visibilityObserver.observe(container);

    const onContextLost = (event: Event) => {
      event.preventDefault();
      setWebglFailed(true);
    };
    canvas.addEventListener('webglcontextlost', onContextLost);

    let rafId = 0;
    const startTime = performance.now();

    const render = (now: number) => {
      rafId = window.requestAnimationFrame(render);
      if (!isVisible || document.hidden) return;

      pointerCurrent.current.x += (pointerTarget.current.x - pointerCurrent.current.x) * 0.06;
      pointerCurrent.current.y += (pointerTarget.current.y - pointerCurrent.current.y) * 0.06;

      const elapsed = (now - startTime) * 0.001;
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform1f(uTime, elapsed);
      gl.uniform2f(uResolution, canvas.width, canvas.height);
      gl.uniform2f(uPointer, pointerCurrent.current.x, pointerCurrent.current.y);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      canvas.removeEventListener('webglcontextlost', onContextLost);
      gl.deleteBuffer(buffer);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      gl.deleteProgram(program);
    };
  }, [reducedMotion, webglFailed]);

  const updatePointer = (clientX: number, clientY: number) => {
    const container = containerRef.current;
    if (!container) return;
    const rect = container.getBoundingClientRect();
    const nx = ((clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
    const ny = ((clientY - rect.top) / Math.max(1, rect.height)) * 2 - 1;
    pointerTarget.current.x = Math.max(-1, Math.min(1, nx));
    pointerTarget.current.y = Math.max(-1, Math.min(1, ny));
  };

  if (reducedMotion || webglFailed) {
    return <SculptureFallback />;
  }

  return (
    <div
      ref={containerRef}
      onPointerMove={(e) => updatePointer(e.clientX, e.clientY)}
      onPointerLeave={() => {
        pointerTarget.current.x = 0;
        pointerTarget.current.y = 0;
      }}
      className="relative h-full w-full touch-pan-y select-none"
      aria-label="Interactive 3D generative WebGL sculpture responding to pointer movement"
      role="img"
    >
      {/* Delicate architectural orbital ring framing the live WebGL sculpture */}
      <svg
        viewBox="0 0 400 400"
        className="pointer-events-none absolute inset-0 h-full w-full animate-orbit-slow opacity-40"
        fill="none"
        aria-hidden="true"
      >
        <circle
          cx="200"
          cy="200"
          r="182"
          stroke="#F8F4EC"
          strokeOpacity="0.28"
          strokeWidth="0.9"
          strokeDasharray="4 10"
        />
        <circle cx="200" cy="18" r="3.5" fill="#D8FF64" />
        <circle cx="382" cy="200" r="3.5" fill="#FF604A" />
      </svg>

      <canvas ref={canvasRef} className="h-full w-full" />
    </div>
  );
}
