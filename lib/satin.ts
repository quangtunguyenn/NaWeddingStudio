/** Lụa satin bạc chuyển động chậm, vẽ bằng WebGL thuần ở nửa độ phân giải cho nhẹ máy. */
const VS = 'attribute vec2 a;varying vec2 v;void main(){v=a*.5+.5;gl_Position=vec4(a,0.,1.);}';
const FS = `precision highp float;varying vec2 v;uniform float t,asp,s;uniform vec2 m;
float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float H(vec2 p){
  p=mat2(.82,-.57,.57,.82)*p;
  vec2 q=vec2(n(p*.8+vec2(t*.05,0.)),n(p*.8+vec2(4.1,-t*.04)));
  float a=p.x*1.5+q.x*2.6+q.y*1.1;
  return sin(a*2.1)*.42+sin(a*4.3+q.y*5.)*.13+n(p*1.3+q*2.2+t*.03)*.75;
}
void main(){
  vec2 p=vec2(v.x*asp,v.y+s*.35)*1.55+m*.05;float e=.012;
  float c=H(p),dx=H(p+vec2(e,0.))-c,dy=H(p+vec2(0.,e))-c;
  vec3 N=normalize(vec3(-dx/e,-dy/e,2.3)),L=normalize(vec3(-.45,.7,.75)+vec3(m*.25,0.));
  float d=dot(N,L),sp=pow(max(dot(reflect(-L,N),vec3(0.,0.,1.)),0.),14.);
  vec3 col=mix(vec3(.60,.63,.67),vec3(.90,.915,.93),smoothstep(.12,.92,d));
  col+=sp*vec3(.17,.17,.165);
  col=mix(col,vec3(.955,.96,.97),.16);
  gl_FragColor=vec4(min(col,1.),1.);
}`;

export function startSatin(cv: HTMLCanvasElement, state: { scroll: number }): () => void {
  const gl = cv.getContext('webgl', { antialias: false, alpha: false });
  if (!gl) return () => {};
  const mk = (type: number, code: string) => { const x = gl.createShader(type)!; gl.shaderSource(x, code); gl.compileShader(x); return x; };
  const pr = gl.createProgram()!;
  gl.attachShader(pr, mk(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, mk(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr);
  if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) { console.warn('Satin shader:', gl.getProgramInfoLog(pr)); return () => {}; }
  gl.useProgram(pr);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(pr, 'a'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  const U = (k: string) => gl.getUniformLocation(pr, k), u = { t: U('t'), asp: U('asp'), s: U('s'), m: U('m') };
  const m = { x: 0, y: 0, tx: 0, ty: 0 };
  let raf = 0, on = true, last = 0;
  const k = innerWidth <= 820 ? .4 : .5; // lụa mềm, phóng lên vẫn mịn
  const size = () => { cv.width = Math.max(1, cv.clientWidth * k); cv.height = Math.max(1, cv.clientHeight * k); gl.viewport(0, 0, cv.width, cv.height); };
  const loop = (ms: number) => {
    raf = on ? requestAnimationFrame(loop) : 0;
    if (ms - last < 30) return; // lụa trôi chậm, 30 hình một giây là đủ mượt
    last = ms;
    m.x += (m.tx - m.x) * .06; m.y += (m.ty - m.y) * .06;
    gl.uniform1f(u.t, 20 + ms / 1000); gl.uniform1f(u.asp, cv.width / cv.height); gl.uniform1f(u.s, state.scroll); gl.uniform2f(u.m, m.x, -m.y);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    cv.classList.add('live');
  };
  const move = (e: PointerEvent) => { m.tx = e.clientX / innerWidth * 2 - 1; m.ty = e.clientY / innerHeight * 2 - 1; };
  const ro = new ResizeObserver(size); ro.observe(cv);
  const io = new IntersectionObserver(([e]) => { on = e.isIntersecting; if (on && !raf) raf = requestAnimationFrame(loop); }); io.observe(cv);
  addEventListener('pointermove', move, { passive: true });
  size(); raf = requestAnimationFrame(loop);
  return () => { on = false; cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); removeEventListener('pointermove', move); };
}
