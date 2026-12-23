// Scena strzału: nocny stadion, bramka i piłka rysowane na karcie graficznej (jeden shader, bez bibliotek).
// Świat w metrach: y w górę, linia bramkowa z = 0, kamera patrzy w stronę −z. Bramka ma trzy pola: gospodarze, remis, goście.
import { hexRgb } from "./kits";

const GOAL = { w: 3.5, h: 3.4, back: -1.6 };   // połowa szerokości, wysokość, głębokość siatki
const BALL = { r: 0.42, z: 9 };
const VIEWS = {
  shot: { y: 2.4, z: 15, f: 3.69 },    // za piłką, na wysokości strzelca
  high: { y: 11, z: 30, f: 2.62 },     // z wysoka, całe pole karne (Tabela)
};
// Gdzie na ekranie wypada bramka i piłka w ujęciu „shot” (w × h pikseli, horyzont jako część wysokości)
export function shotBox(w, h, horizon) {
  const at = (x, y, z) => { const c = VIEWS.shot, d = c.z - z; return [w / 2 + (x * c.f / d) * (w / 2), h * horizon - (((y - c.y) * c.f) / d) * (w / 2)]; };
  const [x0, y0] = at(-GOAL.w, GOAL.h, 0), [x1, y1] = at(GOAL.w, 0, 0), [bx, by] = at(0, BALL.r, BALL.z);
  return { left: x0, top: y0, width: x1 - x0, height: y1 - y0, bx, by, br: (BALL.r * VIEWS.shot.f / (VIEWS.shot.z - BALL.z)) * (w / 2) };
}

const VS = "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}";
const FS = `precision highp float;
uniform vec2 uRes; uniform float uT,uShift,uF,uPick,uAmb; uniform vec3 uCam,uBall,uHome,uAway,uTrail,uZone; uniform vec2 uLamp; uniform mat3 uRot; uniform vec4 uHit; uniform float uTr;
#define PHI 1.618034
float ss(float a,float b,float x){float t=clamp((x-a)/(b-a),0.,1.);return t*t*(3.-2.*t);}
float sq(float x){return x*x;}
float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
float band(float x,float w,float a){float s=abs(fract(x/w*.5)-.5)*2.;return ss(.5-a,.5+a,s);}
float line(float d,float w,float a){return 1.-ss(w-a,w+a,abs(d));}
vec3 side(float x){return mix(uHome,uAway,ss(-1.1,1.1,x));}

// Trybuny: rozmyte sylwetki kibiców, lewa strona w barwach gospodarzy, prawa gości
vec3 crowd(vec2 p){
  vec3 c=vec3(0.); float up=ss(1.,2.,p.y)*(1.-ss(6.2,8.4,p.y));
  for(int k=0;k<2;k++){
    float s=k==0?.36:.62; vec2 q=p/s+float(k)*7.3; q.x+=mod(floor(q.y),2.)*.5;
    vec2 id=floor(q); float r=h1(id+float(k)*17.); float r2=h1(id+31.7);
    float on=mix(uZone.x,uZone.z,ss(-.6,.6,p.x));
    vec2 g=fract(q)-.5-(vec2(r,r2)-.5)*vec2(.3,.12)-vec2(0.,on*.17*sin(uT*8.+r*6.28)); float d=length(g);
    float R=.20+.09*r2; float disc=ss(R,R-.07,d)*(.6+.4*ss(R*.4,R-.05,d));
    vec3 col=r2>.36?side(p.x):mix(vec3(.85,.8,.72),vec3(.35,.42,.5),r);
    float tw=.55+.45*sin(uT*(.5+r*1.3)+r2*30.);
    c+=col*disc*(k==0?.42:.26)*(.2+.8*r*r)*(.55+.45*tw)*(1.+on*2.2);
    c+=vec3(1.,.97,.9)*disc*step(.988,h1(id+floor(uT*2.2+r*9.)))*1.6;
  }
  return c*up;
}
vec3 sky(vec3 ro,vec3 rd,out float led){
  led=0.; vec3 c=mix(vec3(.012,.035,.04),vec3(.004,.012,.022),clamp(rd.y*2.6,0.,1.));
  float t=(-10.-ro.z)/rd.z; vec3 p=ro+rd*t;
  if(t>0.){ float k=uAmb; c=mix(c,vec3(.010,.022,.024),ss(8.6,7.6,p.y)); c+=crowd(p.xy)*k; c+=vec3(.05,.09,.09)*k*exp(-abs(p.y-7.9)*5.); }
  float tl=(-6.5-ro.z)/rd.z; vec3 q=ro+rd*tl;
  if(tl>0.&&q.y<.95){ // bandy LED
    vec3 l=side(q.x); float seg=.75+.25*band(q.x+uT*.5,1.4,.02); float dots=.86+.14*sin(q.x*46.)*sin(q.y*46.);
    float e=ss(.95,.9,q.y)*ss(.02,.08,q.y); c=mix(vec3(.006),l*seg*dots*(.5+.6*uAmb),e*.92); led=e; }
  return c;
}
float ballSh(vec3 p,vec3 l){vec3 oc=p-uBall;float b=dot(oc,l);return b>0.?1.:ss(0.,1.,6.*(sqrt(max(dot(oc,oc)-b*b,0.))-.42)/max(-b,.2));}

vec3 turf(vec3 p,float t,float px){
  float a=px*t*t/max(uCam.y,.5)*.6, ax=px*t;
  float bz=band(p.z+.4,1.55,clamp(a*.7,.01,.5)), bx=band(p.x+.875,1.75,clamp(ax*.8,.008,.5));
  float m=mix(bz,1.-bz,bx);
  float fade=1./(1.+a*9.);
  float n=vn(p.xz*1.7)*.5+vn(p.xz*5.3)*.3+vn(p.xz*17.)*.2;
  float bl=vn(vec2(p.x*95.,p.z*26.))*.6+vn(vec2(p.x*190.+p.z*9.,p.z*60.))*.4;
  vec3 g=mix(vec3(.012,.098,.030),vec3(.040,.205,.046),m);
  g*=.72+.56*n; g*=mix(1.,.45+1.1*bl,fade*.85); g+=vec3(.05,.12,.02)*pow(bl,5.)*fade*1.2;
  float w=.062, L=line(p.z,w,a+.01); 
  L=max(L,max(line(p.z-3.3,w,a+.01)*step(abs(p.x),2.95),line(abs(p.x)-2.9,w,ax+.01)*step(p.z,3.3)*step(0.,p.z)));
  L=max(L,1.-ss(.12,.12+a+.02,length((p-vec3(0,0,9.)).xz)));
  L=max(L,max(line(p.z-12.5,w,a+.01)*step(abs(p.x),6.45),line(abs(p.x)-6.4,w,ax+.01)*step(p.z,12.5)*step(0.,p.z)));
  L=max(L,line(length((p-vec3(0,0,9.)).xz)-4.9,w,a+.01)*step(12.5,p.z));
  g=mix(g,vec3(.80,.90,.82)*(.72+.4*bl),L*.86);
  float pool=exp(-dot(p.xz-vec2(0,4.),p.xz-vec2(0,4.))*.022)*.95+.12;
  vec3 lit=vec3(1.,.98,.92)*(uLamp.x*(.55+.3*exp(-sq(p.x+2.4)*.12))+uLamp.y*(.55+.3*exp(-sq(p.x-2.4)*.12)))*pool*1.18;
  float s1=ballSh(p,normalize(vec3(-5.5,6.,-9.))),s2=ballSh(p,normalize(vec3(5.5,6.,-9.))),s3=ballSh(p,normalize(vec3(-3.,8.,9.))),s4=ballSh(p,normalize(vec3(3.,8.,9.)));
  lit*=.40*s1*(uLamp.x)+.40*s2*(uLamp.y)+.1*s3+.1*s4+.0; 
  float cd=length(p.xz-uBall.xz); lit*=1.-.75*exp(-cd*cd*7.)*exp(-max(uBall.y-.42,0.)*2.2);
  vec3 spill=uHome*(.10+uZone.x*1.1)*exp(-sq(p.x+2.4)*.5)+uAway*(.10+uZone.z*1.1)*exp(-sq(p.x-2.4)*.5)+vec3(.8,.9,.86)*uZone.y*.8*exp(-p.x*p.x*.6);
  lit+=spill*exp(-p.z*.24)*1.3*uAmb;
  float sheen=pow(clamp(1.-uCam.y/t,0.,1.),4.); 
  return g*(lit*1.32+.03)+vec3(.5,.6,.5)*sheen*.012*(uLamp.x+uLamp.y)*m;
}
vec4 net(vec3 ro,vec3 rd,float px){
  vec4 o=vec4(0.); float z=-1.6; vec3 p=vec3(0.);
  for(int i=0;i<3;i++){float t=(z-ro.z)/rd.z;p=ro+rd*t;vec2 d=p.xy-uHit.xy;z=-1.6-uHit.z*exp(-dot(d,d)*1.1)+uHit.w*sin(length(d)*5.)*exp(-dot(d,d)*.35);}
  float a=px*17.*.9; 
  if(abs(p.x)<3.5&&p.y<3.4&&p.y>0.){
    float s=.2; vec2 g=abs(fract(p.xy/s)-.5)*s; float l=1.-ss(.0,a*1.15,s*.5-max(g.x,g.y));
    float x=p.x/3.5*1.5+1.5; vec3 zc=x<1.?uHome:(x<2.?vec3(.85,.93,.9):uAway); float zw=x<1.?uZone.x:(x<2.?uZone.y:uZone.z);
    float ed=ss(0.,.03,abs(fract(x+.5)-.5));
    vec3 c=mix(vec3(.5,.56,.55)*(.25+.75*uAmb),zc*1.5+.25,zw); float al=l*(.36+.4*zw);
    float zx=fract(x)-.5; float gl=exp(-zx*zx*5.)*(.35+.65*exp(-sq((p.y-1.5)/1.7))); vec3 fill=zc*zw*gl*(x>1.&&x<2.?.34:.75);
    o=vec4(c*al+fill*(1.-al), al+(1.-al)*(.46+.2*zw*gl));
  } else if(p.y<3.5) {
    float sx=p.x<0.?-3.5:3.5; float t=(sx-ro.x)/rd.x; vec3 q=ro+rd*t;
    if(t>0.&&q.z<0.&&q.z>-1.6&&q.y<3.4&&q.y>0.){vec2 g=abs(fract(q.zy/.2)-.5)*.2;float l=1.-ss(0.,a*2.4,.1-max(g.x,g.y));o=vec4(vec3(.45,.5,.5)*uAmb*l*.4,l*.4);}
  }
  return o;
}
vec4 posts(vec2 p,float px){
  float a=px*15.; vec2 q=vec2(abs(p.x),p.y); 
  float dv=max(abs(q.x-3.5),max(-q.y,q.y-3.4)), dh=max(abs(p.y-3.4),q.x-3.5); 
  float r=.085; bool v=dv<dh; float d=v?abs(q.x-3.5):abs(p.y-3.4);
  float al=1.-ss(r-a,r+a,min(length(vec2(max(q.y-3.4,0.),q.x-3.5))+max(-q.y,0.)*9.,length(vec2(max(q.x-3.5,0.),p.y-3.4))));
  float s=clamp(d/r,0.,1.); float sg=v?sign(p.x)*(q.x-3.5)/r:(p.y-3.4)/r;
  vec3 c=vec3(.93,.96,.95)*(.42+.58*sqrt(1.-s*s))*(.16+.95*uAmb); c+=side(p.x)*.22*uAmb*(v?clamp(-sg*sign(p.x),0.,1.):.4);
  c+=(p.x<0.?uHome*uZone.x:uAway*uZone.z)*.4;
  return vec4(c,al);
}
vec3 ballCol(vec3 n,vec3 rd,vec3 hp){
  vec3 q=abs(uRot*n); 
  float P=max(dot(q,vec3(0.,1.,PHI)),max(dot(q,vec3(1.,PHI,0.)),dot(q,vec3(PHI,0.,1.))))/1.902113/.9393;
  float ip=1./PHI; vec4 h=vec4(q.x+q.y+q.z,q.x*ip+q.z*PHI,q.y*PHI+q.z*ip,q.x*PHI+q.y*ip)/1.7320508/.9150;
  vec3 hm=vec3(-q.x*ip+q.z*PHI,q.y*PHI-q.z*ip,q.x*PHI-q.y*ip)/1.7320508/.9150;
  float b1=-1.,b2=-1.; 
  for(int i=0;i<7;i++){float v=i==0?h.x:i==1?h.y:i==2?h.z:i==3?h.w:i==4?hm.x:i==5?hm.y:hm.z; if(v>b1){b2=b1;b1=v;}else if(v>b2)b2=v;}
  float pent=ss(-.004,.004,P-b1); float seam=1.-ss(.0,.016,b1-max(b2,P)); seam=max(seam*(1.-pent),1.-ss(0.,.013,abs(P-b1)));
  vec3 al=mix(vec3(.90,.92,.91),vec3(.016,.022,.022),pent); al*=1.-.62*seam;
  vec3 k1=normalize(vec3(-.45,.75,.62)),k2=normalize(vec3(.55,.7,.55));
  float d1=max(dot(n,k1),0.),d2=max(dot(n,k2),0.); float hemi=.5+.5*n.y;
  vec3 L=vec3(1.,.98,.94)*(d1*.62*uLamp.x+d2*.44*uLamp.y)+mix(vec3(.02,.11,.035),vec3(.12,.15,.16),hemi)*uAmb*.9+.012;
  float fr=pow(max(1.-max(dot(n,-rd),0.),0.),2.6);
  vec3 rim=(uHome*ss(.1,-.8,n.x)+uAway*ss(-.1,.8,n.x))*fr*1.5*uAmb+vec3(1.)*fr*max(n.y,0.)*.55*uAmb;
  vec3 r=reflect(rd,n); float sp=pow(max(dot(r,k1),0.),46.)*uLamp.x+pow(max(dot(r,k2),0.),46.)*uLamp.y;
  float ao=mix(1.,.45+.55*ss(-1.,.35,n.y),exp(-max(hp.y,0.)*1.2));
  return al*L*ao*1.25+rim*(.35+.65*ao)+sp*.55*(.5+.5*al);
}
vec3 lamp(vec2 uv,vec2 c,float I){
  vec2 d=uv-c; float g=0.; 
  for(int i=0;i<4;i++)for(int j=0;j<2;j++){vec2 e=d-vec2((float(i)-1.5)*.052,(float(j)-.5)*.052);g+=ss(.026,.012,length(e))*1.8+.0009/(dot(e,e)+.0009);}
  float r=length(d); float st=.012/(abs(d.y)*9.+.05)*exp(-abs(d.x)*3.2);
  return vec3(.86,.96,1.)*(g*exp(-r*3.4)*1.25+.05*exp(-r*2.2)+st*.5)*I;
}
float beam(vec2 uv,vec2 c,vec2 dir,float w){vec2 d=uv-c;float a=dot(d,dir);float x=abs(d.x*dir.y-d.y*dir.x);return step(0.,a)*exp(-sq(x/(w+a*.34))*2.)*exp(-a*.62);}
void main(){
  vec2 uv=(gl_FragCoord.xy-.5*uRes)/(.5*uRes.x); float px=2./uRes.x/uF*1.;
  vec3 ro=uCam, rd=normalize(vec3(uv.x,uv.y-uShift,-uF)); float k=1./(-rd.z);
  float led; vec3 c; float tg=-ro.y/rd.y;
  vec3 gp=ro+rd*tg;
  if(rd.y<0.&&gp.z>-6.5){c=turf(gp,tg,px); float fog=1.-exp(-max(tg-9.,0.)*.03); c=mix(c,vec3(.03,.07,.06)*uAmb,fog*.6); c+=side(gp.x)*exp(-(gp.z+6.5)*1.6)*.5*uAmb;}
  else c=sky(ro,rd,led);
  vec4 n=net(ro,rd,px); c=c*(1.-n.a)+n.rgb;
  vec3 pg=ro+rd*((0.-ro.z)/rd.z); vec4 po=posts(pg.xy,px);
  // smuga za piłką
  if(uTr>0.){vec2 A=vec2(uTrail.x-ro.x,uTrail.y-ro.y)*uF/(ro.z-uTrail.z)+vec2(0.,uShift),B=vec2(uBall.x-ro.x,uBall.y-ro.y)*uF/(ro.z-uBall.z)+vec2(0.,uShift);
    vec2 ab=B-A;float h=clamp(dot(uv-A,ab)/max(dot(ab,ab),1e-5),0.,1.);float w=mix(.02,.42*uF/(ro.z-uBall.z),h);float d=length(uv-A-ab*h);c+=(side(uBall.x)*.6+.4)*exp(-d*d/(w*w)*2.4)*h*uTr*1.1;}
  vec3 oc=ro-uBall; float b=dot(oc,rd),h=b*b-dot(oc,oc)+.1764; float bt=-b-sqrt(max(h,0.)); bool front=uBall.z>-.05;
  float edge=ss(0.,px*bt*1.1*2.*.42,h);
  if(front)c=mix(c,po.rgb,po.a);
  if(h>0.){vec3 hp=ro+rd*bt;c=mix(c,ballCol(normalize(hp-uBall),rd,hp),edge);}
  if(!front)c=mix(c,po.rgb,po.a);
  // jupitery i snopy światła
  vec2 l1=vec2(-6.35-ro.x,6.1-ro.y)*uF/(ro.z+12.)+vec2(0.,uShift),l2=vec2(6.35-ro.x,6.1-ro.y)*uF/(ro.z+12.)+vec2(0.,uShift);
  float hz=.72+.28*vn(uv*2.3+vec2(uT*.05,-uT*.03));
  c+=vec3(.5,.78,.8)*(beam(uv,l1,normalize(vec2(.55,-1.)),.05)*uLamp.x+beam(uv,l2,normalize(vec2(-.55,-1.)),.05)*uLamp.y)*.10*hz;
  c+=lamp(uv,l1,uLamp.x)+lamp(uv,l2,uLamp.y);
  c*=1.-.32*ss(.75,1.9,length(uv*vec2(1.,.72)));
  c=c*(2.51*c+.03)/(c*(2.43*c+.59)+.14); c=pow(clamp(c,0.,1.),vec3(.4545));
  c+=(h1(gl_FragCoord.xy+fract(uT))-.5)*.018;
  gl_FragColor=vec4(c,1.);
}`;

const lin = h => hexRgb(h).map(v => Math.pow(v / 255, 2.2));
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const ease = t => 1 - Math.pow(1 - clamp(t, 0, 1), 3);
const inOut = t => { t = clamp(t, 0, 1); return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };

// macierz obrotu wokół osi (ax, ay, az) o kąt a, mnożona z lewej przez R
function spin(R, [x, y, z], a) {
  const c = Math.cos(a), s = Math.sin(a), k = 1 - c;
  const M = [c + x * x * k, y * x * k + z * s, z * x * k - y * s, x * y * k - z * s, c + y * y * k, z * y * k + x * s, x * z * k + y * s, y * z * k - x * s, c + z * z * k];
  const o = new Array(9);
  for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) o[i * 3 + j] = R[j] * M[i * 3] + R[3 + j] * M[i * 3 + 1] + R[6 + j] * M[i * 3 + 2];
  return o;
}

const AIM = { home: [-2.33, 1.75], draw: [0, 1.75], away: [2.33, 1.75] };
export const ZONES = ["home", "draw", "away"];

export function createStage(canvas, { reduced = false, intro = true, horizon = 0.35, still = false, view = "shot" } = {}) {
  const CAM = VIEWS[view], calm = reduced || view === "high";
  const gl = canvas.getContext("webgl", { antialias: false, alpha: false, powerPreference: "high-performance", preserveDrawingBuffer: still });
  if (!gl) return null;
  const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); return s; };
  const U = {};
  const init = () => {
    const pr = gl.createProgram();
    gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(pr));
    gl.useProgram(pr);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const ap = gl.getAttribLocation(pr, "p"); gl.enableVertexAttribArray(ap); gl.vertexAttribPointer(ap, 2, gl.FLOAT, false, 0, 0);
    ["uRes", "uT", "uShift", "uF", "uAmb", "uCam", "uBall", "uHome", "uAway", "uTrail", "uZone", "uLamp", "uRot", "uHit", "uTr"].forEach(n => { U[n] = gl.getUniformLocation(pr, n); });
  };
  init();

  const S = {
    t: 0, home: lin("#888888"), away: lin("#888888"), homeTo: null, awayTo: null, zone: [0, 0, 0], zoneTo: [0, 0, 0], rot: spin([1, 0, 0, 0, 1, 0, 0, 0, 1], [0.5, 0.7, 0.5], 0.7),
    ball: view === "high" ? [0, BALL.r, 60] : [0, BALL.r, BALL.z], trail: null, hit: [0, 1.7, 0, 0], lean: [0, 0], intro: intro && !reduced ? 0 : 1, kick: null, drop: null, wob: null, dpr: 1, slow: 0,
  };
  let w = 0, h = 0, raf = 0, last = 0, calmSince = 0, running = false, visible = true;

  function resize() {
    const r = canvas.getBoundingClientRect(); w = r.width; h = r.height;
    S.dpr = Math.min(window.devicePixelRatio || 1, [1.75, 1.25, 0.9][S.slow]);
    canvas.width = Math.max(2, Math.round(w * S.dpr)); canvas.height = Math.max(2, Math.round(h * S.dpr)); gl.viewport(0, 0, canvas.width, canvas.height);
  }
  // Horyzont w danej części wysokości; punkt świata → piksel na ekranie
  const shift = () => (1 - 2 * horizon) * (h / w);

  function camera() {
    const k = inOut(S.intro), sway = calm ? 0 : 1;
    const e = 1 - k;
    return { p: [Math.sin(S.t * 0.35) * 0.10 * sway + e * 1.6, CAM.y + Math.sin(S.t * 0.5) * 0.03 * sway + e * 7.5, CAM.z + e * 13], f: CAM.f - e * 1.5, s: shift() + e * 0.55 };
  }
  function lamps() {
    if (S.intro >= 1) return [1, 1, 1];
    const f = (t, at) => { const x = S.intro * 2.3 - at; if (x < 0) return 0; if (x < 0.07) return 0.7; if (x < 0.13) return 0.12; return Math.min(1, 0.55 + (x - 0.13) * 2.2); };
    const a = f(0, 0.25), b = f(0, 0.62); return [a, b, clamp((a + b) / 2, 0, 1)];
  }

  function draw() {
    const c = camera(), l = lamps();
    gl.uniform2f(U.uRes, canvas.width, canvas.height); gl.uniform1f(U.uT, S.t); gl.uniform1f(U.uShift, c.s); gl.uniform1f(U.uF, c.f); gl.uniform1f(U.uAmb, l[2]);
    gl.uniform3fv(U.uCam, c.p); gl.uniform3fv(U.uBall, S.ball); gl.uniform3fv(U.uHome, S.home); gl.uniform3fv(U.uAway, S.away); gl.uniform3fv(U.uZone, S.zone);
    gl.uniform2f(U.uLamp, l[0], l[1]); gl.uniformMatrix3fv(U.uRot, false, S.rot); gl.uniform4fv(U.uHit, S.hit);
    gl.uniform3fv(U.uTrail, S.trail ? S.trail.p : S.ball); gl.uniform1f(U.uTr, S.trail ? S.trail.a : 0);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }

  function step(dt) {
    S.t += dt;
    if (S.intro < 1) S.intro = Math.min(1, S.intro + dt / 2.3);
    const m = 1 - Math.exp(-dt * 6);
    if (S.homeTo) for (let i = 0; i < 3; i++) { S.home[i] += (S.homeTo[i] - S.home[i]) * m; S.away[i] += (S.awayTo[i] - S.away[i]) * m; }
    const mz = 1 - Math.exp(-dt * 11); for (let i = 0; i < 3; i++) S.zone[i] += (S.zoneTo[i] - S.zone[i]) * mz;
    if (S.kick) {
      const k = S.kick; k.t += dt / k.d; const t = Math.min(1, k.t), z0 = k.from[2], z1 = GOAL.back + BALL.r * 0.6;
      const e = 1 - Math.pow(1 - t, 1.35);
      S.trail = { p: [...S.ball], a: 1 };
      const q = Math.max(0, e - 0.24), at = u => [k.from[0] + (k.to[0] - k.from[0]) * u + k.curve * Math.sin(Math.PI * u), k.from[1] + (k.to[1] - k.from[1]) * u + 0.85 * Math.sin(Math.PI * u), z0 + (z1 - z0) * u];
      S.ball = at(e); S.trail.p = at(q);
      S.rot = spin(S.rot, k.axis, dt * 17);
      if (t >= 1) { S.wob = { t: 0, x: k.to[0], y: k.to[1] }; S.fall = { v: 0, z: S.ball[2] }; const f = k.done; S.kick = null; f?.(); }
    } else if (S.trail) { S.trail.a -= dt * 5; if (S.trail.a <= 0) S.trail = null; }
    if (S.fall) { const f = S.fall; f.v -= 9.8 * dt * 1.4; S.ball[1] += f.v * dt; S.ball[2] = Math.min(-0.7, S.ball[2] + dt * 0.8); S.rot = spin(S.rot, [1, 0, 0], -dt * 3); if (S.ball[1] < BALL.r) { S.ball[1] = BALL.r; f.v = Math.abs(f.v) > 0.8 ? -f.v * 0.42 : 0; } }
    if (S.wob) { const o = S.wob; o.t += dt; const a = Math.exp(-o.t * 4.2); S.hit = [o.x, o.y, 0.75 * a * Math.cos(o.t * 11), 0.13 * a * Math.sin(o.t * 17)]; if (o.t > 1.6) { S.wob = null; S.hit = [0, 1.7, 0, 0]; } }
    if (S.drop) { const d = S.drop; d.v -= 16 * dt; d.y += d.v * dt; if (d.y < BALL.r) { d.y = BALL.r; d.v = Math.abs(d.v) > 1.1 ? -d.v * 0.45 : 0; if (!d.v) S.drop = null; } S.ball = [0, d.y, BALL.z]; S.rot = spin(S.rot, [1, 0, 0], dt * 2.2); }
    if (view === "shot" && !S.kick && !S.fall && !S.drop) { S.ball[0] += (S.lean[0] - S.ball[0]) * (1 - Math.exp(-dt * 14)); S.ball[1] += (BALL.r + S.lean[1] - S.ball[1]) * (1 - Math.exp(-dt * 14)); }
  }

  const slowest = []; // jeśli telefon nie nadąża, zmniejszamy rozdzielczość
  function frame(now) {
    if (!running) return;
    raf = requestAnimationFrame(frame);
    const busy = S.intro < 1 || S.kick || S.wob || S.drop || S.trail || S.fall && S.fall.v;
    if (busy) calmSince = now;
    if (!busy && now - last < (now - calmSince > 12000 ? 64 : 31)) return;   // w spoczynku 30, potem 15 klatek, żeby nie grzać telefonu
    const raw = (now - last) / 1000; last = now;
    if (busy && raw < 0.4) { slowest.push(raw); if (slowest.length === 30) { const avg = slowest.reduce((a, b) => a + b, 0) / 30; slowest.length = 0; if (avg > 0.027 && S.slow < 2) { S.slow++; resize(); } } }
    step(Math.min(raw, 0.05)); draw();
  }
  const play = () => { if (running || still || !visible || document.hidden) return; running = true; last = performance.now(); raf = requestAnimationFrame(frame); };
  const stop = () => { running = false; cancelAnimationFrame(raf); };
  const io = still ? null : new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) play(); else stop(); }); io?.observe(canvas);
  const vis = () => (document.hidden ? stop() : play()); document.addEventListener("visibilitychange", vis);
  const ro = new ResizeObserver(() => { resize(); if (!running) draw(); }); ro.observe(canvas);
  // Telefon może odebrać kartę graficzną po powrocie z innej aplikacji: wtedy budujemy scenę od nowa
  const lost = e => { e.preventDefault(); stop(); canvas.style.opacity = 0; };
  const back = () => { init(); resize(); canvas.style.opacity = 1; draw(); play(); };
  canvas.addEventListener("webglcontextlost", lost); canvas.addEventListener("webglcontextrestored", back);
  resize(); if (reduced || still) draw(); play();

  return {
    S, step, draw,
    colors(a, b, now) { S.homeTo = lin(a); S.awayTo = lin(b); if (now) { S.home = [...S.homeTo]; S.away = [...S.awayTo]; } if (!running) draw(); },
    zone(pick, k = 1) { S.zoneTo = ZONES.map(z => (z === pick || pick === "all" ? k : 0)); if (!running && !still) { S.zone = [...S.zoneTo]; draw(); } },
    lean(x, y) { S.lean = [clamp(x, -0.5, 0.5), clamp(y, 0, 0.3)]; },
    ready() { S.fall = null; S.kick = null; S.lean = [0, 0]; S.ball = [0, BALL.r, BALL.z]; S.drop = null; if (!running) draw(); },
    hop() { if (!reduced && !S.kick && !S.fall && !S.drop) S.drop = { y: BALL.r + 0.01, v: 3.4 }; },
    drop() { S.fall = null; S.lean = [0, 0]; if (reduced) { S.ball = [0, BALL.r, BALL.z]; return; } S.drop = { y: 3.6, v: 0 }; S.ball = [0, 3.6, BALL.z]; },
    skip() { S.intro = 1; },
    kick(pick, done) {
      const [x, y] = AIM[pick]; S.drop = null; S.fall = null;
      if (reduced) { S.ball = [x, BALL.r, -0.7]; draw(); done?.(); return; }
      S.kick = { t: 0, d: 0.5, from: [...S.ball], to: [x, y], curve: pick === "home" ? 0.7 : pick === "away" ? -0.7 : 0.25, axis: pick === "home" ? [0.7, -0.7, 0] : pick === "away" ? [0.7, 0.7, 0] : [1, 0, 0], done };
      play();
    },
    destroy() { stop(); canvas.removeEventListener("webglcontextlost", lost); canvas.removeEventListener("webglcontextrestored", back); io?.disconnect(); ro.disconnect(); document.removeEventListener("visibilitychange", vis); gl.getExtension("WEBGL_lose_context")?.loseContext(); },
  };
}
