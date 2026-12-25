"use client";
import { useEffect, useRef, useState } from "react";

/**
 * Floor plan in WebGL: the full-colour drawing washes in from the entrance and light moves on the pool.
 * With reduced motion, no WebGL, or before it loads, the plain image is shown instead.
 */
const VS = `attribute vec2 p; varying vec2 vUv; void main(){ vUv = vec2(p.x*.5+.5, .5-p.y*.5); gl_Position = vec4(p,0.,1.); }`;
const FS = `precision highp float;
varying vec2 vUv; uniform sampler2D uTex; uniform float uTime, uAspect;
void main(){
  vec2 uv = vUv;
  vec3 c = texture2D(uTex, uv).rgb;
  float pool = smoothstep(.08, .24, c.b - c.r) * smoothstep(.45, .65, c.b);
  vec3 paper = vec3(.984,.973,.949);
  vec2 a = vec2(uAspect, 1.0);

  // the coloured drawing washes in from the entrance (bottom centre)
  float d = length((uv - vec2(.5, 1.0)) * a);
  float T = uTime * .45;
  float reveal = smoothstep(T, T - .16, d);

  // pool: soft moving light on the water
  vec2 pp = uv * a * 22.; vec2 i = pp; float k = 1.;
  for (int n = 0; n < 5; n++) {
    float t = uTime * .5 * (1. - 3.5 / float(n + 1));
    i = pp + vec2(cos(t - i.x) + sin(t + i.y), sin(t - i.y) + cos(t + i.x));
    k += 1. / length(vec2(pp.x / (sin(i.x + t) / .005), pp.y / (cos(i.y + t) / .005)));
  }
  k /= 5.; k = 1.17 - pow(k, 1.4);
  c += pool * clamp(pow(abs(k), 8.), 0., 1.) * .14;
  gl_FragColor = vec4(mix(paper, c, reveal), 1.);
}`;

export function PlanGL({ src, alt, w = 1318, h = 2272, className = "" }: { src: string; alt: string; w?: number; h?: number; className?: string }) {
  const cv = useRef<HTMLCanvasElement>(null);
  const [live, setLive] = useState(false);
  const [dim, setDim] = useState({ w, h });
  const dimRef = useRef({ w, h });

  useEffect(() => {
    const canvas = cv.current;
    if (!canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return; // static image only
    const gl = canvas.getContext("webgl2", { antialias: false, powerPreference: "low-power" });
    if (!gl) return;

    const sh = (type: number, code: string) => { const s = gl.createShader(type)!; gl.shaderSource(s, code); gl.compileShader(s); return s; };
    const prog = gl.createProgram()!;
    gl.attachShader(prog, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FS));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);
    const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "p"); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const U = (n: string) => gl.getUniformLocation(prog, n);
    const uTime = U("uTime"), uAspect = U("uAspect");
    gl.uniform1i(U("uTex"), 0); gl.uniform1f(uAspect, w / h);
    dimRef.current = { w, h }; setDim({ w, h });

    let t0 = performance.now(), visible = true, raf = 0, ready = false, disposed = false;
    const tex = gl.createTexture();
    const img = new Image();
    img.onload = () => {
      if (disposed) return;
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, 0);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, img);
      gl.generateMipmap(gl.TEXTURE_2D); // keeps thin lines smooth when the drawing is scaled down
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      dimRef.current = { w: img.naturalWidth, h: img.naturalHeight }; setDim(dimRef.current);
      gl.uniform1f(uAspect, img.naturalWidth / img.naturalHeight);
      ready = true; t0 = performance.now(); setLive(true);
    };
    img.src = src;

    const size = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const cw = Math.round(canvas.clientWidth * dpr);
      const ch = Math.round(cw * (dimRef.current.h / dimRef.current.w));
      if (canvas.width !== cw) { canvas.width = cw; canvas.height = ch; gl.viewport(0, 0, cw, ch); }
    };
    const frame = () => {
      raf = requestAnimationFrame(frame);
      if (!ready || !visible) return;
      size();
      gl.uniform1f(uTime, (performance.now() - t0) / 1000);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    };
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible && !ready) t0 = performance.now(); }, { threshold: 0.15 });
    io.observe(canvas);
    raf = requestAnimationFrame(frame);
    return () => {
      disposed = true; cancelAnimationFrame(raf); io.disconnect();
      gl.deleteTexture(tex); gl.deleteBuffer(buf); gl.deleteProgram(prog);
      setLive(false);
    };
  }, [src, w, h]);

  return (
    <div className={`relative mx-auto w-full ${className}`} style={{ aspectRatio: `${dim.w} / ${dim.h}`, maxWidth: `${Math.round((720 * dim.w) / dim.h)}px` }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} width={w} height={h} className={`absolute inset-0 h-full w-full object-contain transition-opacity duration-700 ${live ? "opacity-0" : "opacity-100"}`} />
      <canvas ref={cv} aria-hidden className="absolute inset-0 h-full w-full" />
    </div>
  );
}
