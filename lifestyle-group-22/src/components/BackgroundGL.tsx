"use client";
import { useEffect, useRef } from "react";

/** Sunlight falling through palm leaves on to a plain wall. */
const FS = `precision highp float;
uniform float T,S;uniform vec2 R,M;
float hash(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*noise(p);p=mat2(1.6,1.2,-1.2,1.6)*p;a*=.5;}return v;}
mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
vec3 dith(vec3 c){return c+(hash(gl_FragCoord.xy+fract(T))-.5)/160.;}
float frond(vec2 p,vec2 o,float a,float len,float bend,float N,float bl){
 vec2 q=rot(a)*(p-o)/len;q.y+=bend*q.x*q.x;float u=q.x,v=abs(q.y),sd=q.y>0.?.5:0.;
 float u0=u-v*.75;float L=.5*sqrt(max(u0,0.))*(1.02-u0*.8);
 float f=abs(fract(u0*N+sd)-.5)*2.;float k=clamp(v/max(L,.001),0.,1.);
 float w=.62*pow(1.-k,.55)*(.55+.45*smoothstep(0.,.25,k));
 float s=smoothstep(bl,-bl,f-w)*smoothstep(1.,.86,k)*smoothstep(0.,.06,u0)*smoothstep(1.02,.94,u0);
 float st=smoothstep(.010+bl*.012,.0,v)*step(0.,u)*smoothstep(1.,.9,u);
 return max(s,st*.9);}
void main(){
 vec2 p=(gl_FragCoord.xy-.5*R)/R.y;float asp=.5*R.x/R.y;p.y+=.10*sin(S*.55); // drifts gently with the scroll and never leaves the page
p+=M*.012;
 float t=T*.35;float w1=sin(t)*.03+sin(t*1.7+1.)*.014,w2=sin(t*.8+2.)*.035+sin(t*2.1)*.01,w3=sin(t*.6+4.)*.03;
 float s=0.;
 s=max(s,frond(p,vec2(asp+.18,.62),2.72+w1,1.45,.22,15.,.34)*.95);
 s=max(s,frond(p,vec2(asp+.12,.86),3.55+w2-.42,1.25,-.18,14.,.42)*.8);
 s=max(s,frond(p,vec2(asp+.25,.05),2.95+w3,1.05,.25,13.,.55)*.62);
 float far=frond(p,vec2(-asp-.22,-.72),.62+w2,1.25,.2,12.,.75)*.5;
 far=max(far,frond(p,vec2(-asp-.1,-.95),1.1+w1,1.1,-.2,12.,.85)*.42);
 s=1.-(1.-s)*(1.-far);
 float beam=smoothstep(-.9,.9,dot(p,normalize(vec2(.75,.66)))+.12*sin(T*.05));
 float pl=fbm(p*5.)*.5+noise(p*90.)*.12;
 vec3 lit=mix(vec3(.945,.922,.880),vec3(.992,.976,.940),beam);
 vec3 shd=mix(vec3(.845,.822,.790),vec3(.862,.835,.792),beam);
 vec3 L=mix(lit,shd,s*(.55+.45*beam))+(pl-.3)*.018;
 gl_FragColor=vec4(dith(L),1.);}`;
const VS = "attribute vec2 a; void main(){ gl_Position = vec4(a, 0.0, 1.0); }";

export function BackgroundGL() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const gl = canvas?.getContext("webgl", { antialias: false, alpha: false, powerPreference: "low-power" });
    if (!canvas || !gl) return; // the plain wall behind stays
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const shader = (type: number, src: string) => { const s = gl.createShader(type)!; gl.shaderSource(s, src); gl.compileShader(s); return s; };
    const prog = gl.createProgram()!;
    gl.attachShader(prog, shader(gl.VERTEX_SHADER, VS)); gl.attachShader(prog, shader(gl.FRAGMENT_SHADER, FS));
    gl.bindAttribLocation(prog, 0, "a"); gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    const [uT, uS, uR, uM] = ["T", "S", "R", "M"].map((n) => gl.getUniformLocation(prog, n));

    let time = 8, raf = 0, last = performance.now();
    const target = { x: 0, y: 0 }, cur = { x: 0, y: 0, s: window.scrollY / window.innerHeight };

    const draw = () => {
      gl.uniform1f(uT, time); gl.uniform1f(uS, cur.s);
      gl.uniform2f(uR, canvas.width, canvas.height); gl.uniform2f(uM, cur.x, cur.y);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    };
    const resize = () => {
      canvas.width = Math.max(1, canvas.clientWidth); canvas.height = Math.max(1, canvas.clientHeight); // soft shadows need no extra pixels
      gl.viewport(0, 0, canvas.width, canvas.height);
      draw();
    };
    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now; time += dt;
      cur.x += (target.x - cur.x) * 0.04; cur.y += (target.y - cur.y) * 0.04; cur.s += (window.scrollY / window.innerHeight - cur.s) * 0.06;
      draw();
      raf = requestAnimationFrame(frame);
    };
    const onMove = (e: PointerEvent) => { target.x = (e.clientX / window.innerWidth) * 2 - 1; target.y = 1 - (e.clientY / window.innerHeight) * 2; };
    const onVis = () => { cancelAnimationFrame(raf); if (!document.hidden && !still) { last = performance.now(); raf = requestAnimationFrame(frame); } };

    const ro = new ResizeObserver(resize); ro.observe(canvas); resize();
    canvas.style.opacity = "1";
    if (!still) {
      window.addEventListener("pointermove", onMove, { passive: true });
      document.addEventListener("visibilitychange", onVis);
      raf = requestAnimationFrame(frame);
    }
    return () => {
      cancelAnimationFrame(raf); ro.disconnect();
      window.removeEventListener("pointermove", onMove); document.removeEventListener("visibilitychange", onVis);
      gl.deleteBuffer(buf); gl.deleteProgram(prog);
    };
  }, []);

  return (
    <div className="leaf-wall pointer-events-none fixed inset-0 -z-10" aria-hidden>
      <canvas ref={ref} className="absolute inset-0 h-full w-full opacity-0 transition-opacity duration-1000" />
    </div>
  );
}
