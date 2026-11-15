import { useEffect, useRef } from 'react';
import './Grainient.css';

/**
 * Grainient WebGL Animated Background Component
 * Flowing grainy gradients with configurable colors, angle, flow, silk, and grainAmount.
 * Fulfills all performance requirements:
 * - DPR capped at 1.5
 * - Pauses when off-screen (IntersectionObserver) or tab is hidden (visibilitychange)
 * - Renders a single still frame under prefers-reduced-motion
 * - Fallback background #101C36 if WebGL is unavailable
 */
export default function Grainient({
  colors = ["#0013ff", "#0b206a", "#383ef3", "#101fff", "#2c2ef9"],
  angle = 55,
  flow = 0.8,
  silk = 0.35,
  grainAmount = 0.08,
  className = '',
  style = {},
}) {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    // WebGL Context setup
    const gl = canvas.getContext('webgl', { antialias: false, alpha: false }) ||
               canvas.getContext('experimental-webgl', { antialias: false, alpha: false });

    if (!gl) {
      if (container) container.style.backgroundColor = '#101C36';
      return;
    }

    const vs = 'attribute vec2 p; void main(){ gl_Position = vec4(p, 0.0, 1.0); }';
    const fs = `precision highp float;
uniform vec2 uR;
uniform float uT, uA, uF, uS, uG;
uniform vec3 uC[5];

float h(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

void main() {
  vec2 q = gl_FragCoord.xy / uR;
  vec2 p = (q - 0.5) * vec2(uR.x / uR.y, 1.0);
  float a = uA;
  p = mat2(cos(a), -sin(a), sin(a), cos(a)) * p;
  float t = uT * uF * 0.2;

  for (int i = 1; i < 5; i++) {
    float f = float(i);
    p += uS * 0.9 / f * vec2(sin(p.y * 2.4 * f + t * f + 1.3), cos(p.x * 2.4 * f - t * f * 0.8));
  }

  float v = clamp(p.x * 0.85 + 0.5 + 0.18 * sin(p.y * 2.0 + t), 0.0, 1.0) * 4.0;
  vec3 c = mix(uC[0], uC[1], smoothstep(0.0, 1.0, v));
  c = mix(c, uC[2], smoothstep(1.0, 2.0, v));
  c = mix(c, uC[3], smoothstep(2.0, 3.0, v));
  c = mix(c, uC[4], smoothstep(3.0, 4.0, v));
  c += (h(gl_FragCoord.xy + fract(uT) * 91.0) - 0.5) * uG;

  gl_FragColor = vec4(c, 1.0);
}`;

    const compileShader = (type, source) => {
      const shader = gl.createShader(type);
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        gl.deleteShader(shader);
        return null;
      }
      return shader;
    };

    const vertShader = compileShader(gl.VERTEX_SHADER, vs);
    const fragShader = compileShader(gl.FRAGMENT_SHADER, fs);
    if (!vertShader || !fragShader) {
      if (container) container.style.backgroundColor = '#101C36';
      return;
    }

    const program = gl.createProgram();
    gl.attachShader(program, vertShader);
    gl.attachShader(program, fragShader);
    gl.linkProgram(program);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      if (container) container.style.backgroundColor = '#101C36';
      return;
    }

    gl.useProgram(program);

    // Full screen triangle geometry
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);

    const posLoc = gl.getAttribLocation(program, 'p');
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    // Uniform locations
    const uR = gl.getUniformLocation(program, 'uR');
    const uT = gl.getUniformLocation(program, 'uT');
    const uA = gl.getUniformLocation(program, 'uA');
    const uF = gl.getUniformLocation(program, 'uF');
    const uS = gl.getUniformLocation(program, 'uS');
    const uG = gl.getUniformLocation(program, 'uG');
    const uC = gl.getUniformLocation(program, 'uC');

    // Parse colors to float RGB values
    const palette = colors.length === 5 ? colors : ["#0013ff", "#0b206a", "#383ef3", "#101fff", "#2c2ef9"];
    const rgbValues = palette.flatMap((hex) => {
      const clean = hex.replace('#', '');
      return [
        parseInt(clean.slice(0, 2), 16) / 255,
        parseInt(clean.slice(2, 4), 16) / 255,
        parseInt(clean.slice(4, 6), 16) / 255,
      ];
    });

    gl.uniform3fv(uC, new Float32Array(rgbValues));
    gl.uniform1f(uA, (angle * Math.PI) / 180);
    gl.uniform1f(uF, flow);
    gl.uniform1f(uS, silk);
    gl.uniform1f(uG, grainAmount);

    // Cap DPR at 1.5 for optimal performance
    const getDPR = () => Math.min(window.devicePixelRatio || 1, 1.5);

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let isVisible = true;
    let isDocumentVisible = !document.hidden;
    let animationFrameId = null;

    const resize = () => {
      if (!canvas || !container) return;
      const dpr = getDPR();
      const width = Math.max(1, Math.floor(container.clientWidth * dpr));
      const height = Math.max(1, Math.floor(container.clientHeight * dpr));

      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
        gl.viewport(0, 0, width, height);
        gl.uniform2f(uR, width, height);
      }
      render(performance.now());
    };

    const render = (timeMs) => {
      gl.uniform1f(uT, timeMs / 1000);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    const loop = (timeMs) => {
      render(timeMs);
      if (isVisible && isDocumentVisible && !prefersReducedMotion) {
        animationFrameId = requestAnimationFrame(loop);
      } else {
        animationFrameId = null;
      }
    };

    const startLoop = () => {
      if (!animationFrameId && isVisible && isDocumentVisible && !prefersReducedMotion) {
        animationFrameId = requestAnimationFrame(loop);
      }
    };

    const stopLoop = () => {
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
        animationFrameId = null;
      }
    };

    // Pause when tab is hidden
    const handleVisibilityChange = () => {
      isDocumentVisible = !document.hidden;
      if (isDocumentVisible) {
        startLoop();
      } else {
        stopLoop();
      }
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);

    // Pause when hero is off-screen
    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        isVisible = entry ? entry.isIntersecting : true;
        if (isVisible) {
          startLoop();
        } else {
          stopLoop();
        }
      },
      { threshold: 0.05 }
    );
    intersectionObserver.observe(container);

    const resizeObserver = new ResizeObserver(() => {
      resize();
    });
    resizeObserver.observe(container);

    // Initial render
    resize();
    if (!prefersReducedMotion) {
      startLoop();
    }

    return () => {
      stopLoop();
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      intersectionObserver.disconnect();
      resizeObserver.disconnect();
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vertShader);
      gl.deleteShader(fragShader);
    };
  }, [colors, angle, flow, silk, grainAmount]);

  return (
    <div
      ref={containerRef}
      className={`grainient-container ${className}`.trim()}
      style={style}
    >
      <canvas ref={canvasRef} className="grainient-canvas" aria-hidden="true" />
    </div>
  );
}
