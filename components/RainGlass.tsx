'use client';
import { useEffect, useRef } from 'react';

const VERT = `attribute vec2 a; void main(){ gl_Position = vec4(a,0.,1.); }`;

const FRAG = `
precision highp float;
uniform sampler2D tex;
uniform sampler2D wipeTex; // where the visitor has wiped the glass
uniform vec2 res;      // canvas size, CSS px
uniform float dpr, time, desktop;
uniform vec4 img;      // x, y, w, h of the artwork, CSS px
uniform vec2 fade;     // left edge and width of the artwork fade

const float DROP_SCALE = 0.5; // smaller number, smaller drops
uniform vec3 NIGHT; // page background of the current theme

float hash(vec2 p){ p = fract(p*vec2(123.34,456.21)); p += dot(p,p+45.32); return fract(p.x*p.y); }
float noise(vec2 p){
  vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x), mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x), f.y);
}

vec3 scene(vec2 p, float blur){
  vec2 uv = (p - img.xy) / img.zw;
  vec2 c = clamp(uv,0.,1.);
  vec3 col = texture2D(tex, c, blur).rgb;
  if (blur > 0.) {
    vec2 o = 1.5/img.zw;
    col = (col + texture2D(tex,c+o,blur).rgb + texture2D(tex,c-o,blur).rgb
      + texture2D(tex,c+vec2(o.x,-o.y),blur).rgb + texture2D(tex,c+vec2(-o.x,o.y),blur).rgb) / 5.;
  }
  float a = step(0.,uv.x)*step(uv.x,1.)*step(uv.y,1.);
  if (desktop > .5) a *= smoothstep(fade.x, fade.x+fade.y, p.x);
  else a *= 1. - smoothstep(.75,1.,uv.y);
  return mix(NIGHT, col, a);
}

// best drop covering this pixel: xy = surface normal, z = coverage, w = radius
vec4 drop;
void addDrop(vec2 d, float r){
  float l = length(d)/r;
  if (l < 1.) {
    float m = smoothstep(1., .86, l);
    if (m > drop.z) drop = vec4(d/r, m, r);
  }
}

// small beads that condense, sit, and evaporate
void beads(vec2 p, float size, float amount, float seed){
  vec2 cell = floor(p/size);
  for (int j=-1;j<=1;j++) for (int i=-1;i<=1;i++){
    vec2 id = cell + vec2(float(i),float(j));
    float h = hash(id+seed);
    if (h > amount) continue;
    float life = fract(time*(.015+.03*hash(id+seed+3.)) + hash(id+seed+7.));
    float grow = smoothstep(0.,.03,life) * (1.-smoothstep(.75,1.,life));
    float r = size*(.12+.26*pow(hash(id+seed+11.),2.))*grow;
    if (r < .8) continue;
    vec2 c = (id + .2 + .6*vec2(hash(id+seed+13.), hash(id+seed+17.)))*size;
    vec2 d = p - c;
    d *= 1. + .22*(noise(d/r*1.7 + h*40.) - .5);   // uneven outline
    addDrop(d, r);
  }
}

// big drops that stick, slide, and leave a wet trail
void sliders(vec2 p, float colW, float seed, inout float wiped){
  float base = floor(p.x/colW);
  for (int i=-1;i<=1;i++){
    float col = base + float(i);
    float h = hash(vec2(col,seed));
    float period = 3.5 + 6.*hash(vec2(col,seed+1.));
    float t = time/period + h;
    float cyc = floor(t), f = fract(t);
    float k = hash(vec2(col+cyc*17.,seed+2.));
    float H = res.y/DROP_SCALE + 200.;
    float s = f + .022*sin(f*40.+k*6.) + .009*sin(f*97.);   // stick and slip
    float y = s*H - 80.;
    float x0 = (col + .25 + .5*k)*colW;
    float wig = sin(y*.021+k*9.)*5. + sin(y*.067+k*31.)*2.;
    float x = x0 + wig;
    float r = 10. + 10.*hash(vec2(col+cyc,seed+3.));
    vec2 d = p - vec2(x,y);
    d.y *= d.y < 0. ? .72 : 1.05;                     // tail narrows upward
    d.x *= 1. + clamp(-d.y/r,0.,1.)*.45;
    addDrop(d, r);

    float behind = y - p.y;
    if (behind > 0.) {
      float tx = x0 + sin(p.y*.021+k*9.)*5. + sin(p.y*.067+k*31.)*2.;
      float age = clamp(behind/(H*.42),0.,1.);
      wiped = max(wiped, smoothstep(r*.85, r*.25, abs(p.x-tx)) * (1.-age));
      float step_ = r*1.5;
      float n = floor(p.y/step_);
      float hn = hash(vec2(n, col+cyc+seed));
      vec2 c = vec2(tx + (hn-.5)*r*.7, (n+.5)*step_);
      float tr = r*.34*hn*(1.-age);
      if (tr > .9 && c.y < y - r) addDrop(p-c, tr);
    }
  }
}

void main(){
  vec2 p = vec2(gl_FragCoord.x, res.y*dpr - gl_FragCoord.y)/dpr;
  drop = vec4(0.);
  float wiped = 0.;
  vec2 q = p / DROP_SCALE;
  beads(q, 46., .42, 1.);
  beads(q, 21., .34, 29.);
  beads(q, 9., .22, 57.);
  sliders(q, desktop > .5 ? 115. : 84., 5., wiped);
  sliders(q + vec2(61.,0.), desktop > .5 ? 197. : 139., 91., wiped);

  // misted glass, cleared where a drop has run or the visitor has wiped
  float clean = smoothstep(.12, .75, texture2D(wipeTex, p/res).r);
  drop.z *= 1. - clean;
  vec3 mist = scene(p, 0.5);
  mist = mist*.84 + vec3(.022,.027,.034)*(.7+.6*noise(p*.9));
  vec3 col = mix(mist, scene(p, 0.)*1.12, wiped);

  if (drop.z > 0.) {
    vec2 n = drop.xy;
    float l = min(length(n),1.);
    // each drop is a tiny lens: it shows a flipped, wider view of what is behind it
    vec3 lens = scene(p - n*drop.w*DROP_SCALE*(2.2 + 2.6*l*l), 0.)*1.18 + .012;
    lens *= 1. - .55*smoothstep(.55,1.,l)*(.6-.4*n.y);        // dark rim, heavier on top
    float glow = smoothstep(.2,.95,n.y)*smoothstep(1.,.45,l); // light pooled at the bottom
    lens += (lens*.9 + .07)*glow;
    lens += vec3(.85,.9,1.)*pow(max(0.,1.-length(n-vec2(-.34,-.42))*3.6),2.)*.8; // glint
    float shadow = smoothstep(.75,1.,l)*smoothstep(.1,1.,n.y);
    col = mix(col, lens*(1.-.25*shadow), drop.z);
  }
  col = mix(col, scene(p, 0.)*1.28, clean);
  gl_FragColor = vec4(col,1.);
}`;

export default function RainGlass({ src }: { src: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const art = canvas?.parentElement?.querySelector<HTMLElement>('[data-rain-art]');
    const gl = canvas?.getContext('webgl', { antialias: false, alpha: true, powerPreference: 'low-power' });
    if (!canvas || !art || !gl) return; // the plain background image stays visible

    const shader = (type: number, source: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, source);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) console.warn(gl.getShaderInfoLog(s));
      return s;
    };
    const prog = gl.createProgram()!;
    gl.attachShader(prog, shader(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, shader(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const a = gl.getAttribLocation(prog, 'a');
    gl.enableVertexAttribArray(a);
    gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
    const u = (n: string) => gl.getUniformLocation(prog, n);
    const uRes = u('res'), uDpr = u('dpr'), uTime = u('time'), uDesk = u('desktop'), uImg = u('img'), uFade = u('fade');

    // the wiped area is painted on a small off-screen canvas and read by the shader
    const wipe = document.createElement('canvas');
    const pen = wipe.getContext('2d')!;
    const wipeTexture = gl.createTexture();
    const SCALE = 0.25;
    let dirty = true, mistUntil = 0, lastFade = 0;
    let last: { x: number; y: number } | null = null;
    gl.uniform1i(u('tex'), 0);
    gl.uniform1i(u('wipeTex'), 1);

    const uploadWipe = () => {
      gl.activeTexture(gl.TEXTURE1);
      gl.bindTexture(gl.TEXTURE_2D, wipeTexture);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, wipe);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.activeTexture(gl.TEXTURE0);
      dirty = false;
    };

    const dab = (x: number, y: number) => {
      const r = (window.innerWidth < 768 ? 60 : 105) * SCALE;
      const g = pen.createRadialGradient(x * SCALE, y * SCALE, r * 0.35, x * SCALE, y * SCALE, r);
      g.addColorStop(0, 'rgba(255,255,255,0.9)');
      g.addColorStop(1, 'rgba(255,255,255,0)');
      pen.fillStyle = g;
      pen.fillRect(x * SCALE - r, y * SCALE - r, r * 2, r * 2);
    };

    const uNight = u('NIGHT');
    const readTheme = () => {
      const [cr, cg, cb] = getComputedStyle(document.documentElement).getPropertyValue('--night').trim().split(/\s+/).map(Number);
      gl.uniform3f(uNight, cr / 255, cg / 255, cb / 255);
    };
    readTheme();

    let raf = 0, ready = false, onScreen = true, ratio = 16 / 9;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const layout = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const w = canvas.clientWidth, h = canvas.clientHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      gl.viewport(0, 0, canvas.width, canvas.height);
      wipe.width = Math.max(1, Math.round(w * SCALE));
      wipe.height = Math.max(1, Math.round(h * SCALE));
      pen.fillStyle = '#000';
      pen.fillRect(0, 0, wipe.width, wipe.height);
      dirty = true;
      const c = canvas.getBoundingClientRect(), b = art.getBoundingClientRect();
      const bx = b.left - c.left, by = b.top - c.top;
      const desktop = window.matchMedia('(min-width: 768px)').matches;
      let iw: number, ih: number, ix: number, iy: number;
      if (desktop) {
        iw = Math.max(b.width, b.height * ratio); ih = iw / ratio;
        ix = bx + (b.width - iw) / 2; iy = by + (b.height - ih) / 2;
      } else {
        ih = b.height * 0.44; iw = ih * ratio;
        ix = bx + (b.width - iw) / 2; iy = by - 14;
      }
      gl.uniform2f(uRes, w, h);
      gl.uniform1f(uDpr, canvas.width / w);
      gl.uniform1f(uDesk, desktop ? 1 : 0);
      gl.uniform4f(uImg, ix, iy, iw, ih);
      gl.uniform2f(uFade, bx, b.width * 0.3);
    };

    const draw = (ms: number) => {
      // the mist slowly settles back over wiped areas
      if (ms < mistUntil && ms - lastFade > 100) {
        pen.fillStyle = 'rgba(0,0,0,0.022)';
        pen.fillRect(0, 0, wipe.width, wipe.height);
        lastFade = ms;
        dirty = true;
      }
      if (dirty) uploadWipe();
      gl.uniform1f(uTime, still ? 20 : (ms / 1000) % 3600 + 20);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    const loop = (ms: number) => { draw(ms); raf = requestAnimationFrame(loop); };
    const sync = () => {
      cancelAnimationFrame(raf);
      if (!ready || !onScreen) return;
      if (still) draw(0); else raf = requestAnimationFrame(loop);
    };

    const area = canvas.parentElement!;
    const onMove = (e: PointerEvent) => {
      if (!ready) return;
      const c = canvas.getBoundingClientRect();
      const x = e.clientX - c.left, y = e.clientY - c.top;
      const from = last ?? { x, y };
      const steps = Math.max(1, Math.ceil(Math.hypot(x - from.x, y - from.y) / 24));
      for (let i = 1; i <= steps; i++) dab(from.x + ((x - from.x) * i) / steps, from.y + ((y - from.y) * i) / steps);
      last = { x, y };
      dirty = true;
      mistUntil = performance.now() + 14000;
      if (still) draw(performance.now());
    };
    const lift = () => { last = null; };
    area.addEventListener('pointermove', onMove);
    area.addEventListener('pointerdown', onMove);
    area.addEventListener('pointerleave', lift);
    area.addEventListener('pointercancel', lift);
    area.style.touchAction = 'pan-y'; // sideways finger strokes wipe, vertical ones still scroll

    const image = new Image();
    image.onload = () => {
      ratio = image.width / image.height;
      const pot = document.createElement('canvas'); // power of two, so mipmaps work
      pot.width = pot.height = 1024;
      pot.getContext('2d')!.drawImage(image, 0, 0, 1024, 1024);
      gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, pot);
      gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      ready = true;
      layout();
      sync();
    };
    image.src = src;

    const theme = new MutationObserver(() => { readTheme(); if (ready) sync(); });
    theme.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });

    const ro = new ResizeObserver(() => { if (ready) { layout(); sync(); } });
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => { onScreen = e.isIntersecting; sync(); });
    io.observe(canvas);
    return () => {
      cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); theme.disconnect();
      area.removeEventListener('pointermove', onMove);
      area.removeEventListener('pointerdown', onMove);
      area.removeEventListener('pointerleave', lift);
      area.removeEventListener('pointercancel', lift);
    };
  }, [src]);

  return <canvas ref={ref} aria-hidden className="pointer-events-none absolute inset-0 -z-20 h-full w-full" />;
}
