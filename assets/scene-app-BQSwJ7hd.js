import{A as e,E as t,M as n,T as r,_ as i,d as a,f as o,h as s,i as c,l,m as u,r as d}from"./media-BBPGPjf8.js";import{a as f,c as p,l as m,o as h,s as g}from"./main-D0PkGCj6.js";import{n as _}from"./snap-in-view-BlqYy-vS.js";var v=n(e(),1),y=r(),b=e=>{switch(e){case`top-left`:return[1,0];case`bottom-right`:return[0,1];case`bottom-left`:return[1,1];default:return[0,0]}},x=({speed:e=2.5,rayColor1:n=`#EAB308`,rayColor2:r=`#96c8ff`,intensity:i=2,spread:a=2,origin:o=`top-right`,tilt:s=0,saturation:c=1.5,blend:u=.75,falloff:d=1.6,opacity:f=1,className:x=``})=>{let S=(0,v.useRef)(null),C=(0,v.useRef)(null);return(0,v.useEffect)(()=>{let v=S.current;if(!v)return;let y=t(),x=new p({dpr:Math.min(window.devicePixelRatio,2),alpha:!0,premultipliedAlpha:!1}),w=x.gl;w.clearColor(0,0,0,0),w.canvas.style.width=`100%`,w.canvas.style.height=`100%`,w.canvas.style.display=`block`,w.canvas.style.opacity=`0`,v.appendChild(w.canvas);let[T,E]=b(o),D={iTime:{value:0},iResolution:{value:[1,1]},iSpeed:{value:e},iRayColor1:{value:l(n)},iRayColor2:{value:l(r)},iIntensity:{value:i},iSpread:{value:a},iFlipX:{value:T},iFlipY:{value:E},iTilt:{value:s},iSaturation:{value:c},iBlend:{value:u},iFalloff:{value:d},iOpacity:{value:f}};C.current=D;let O=new h(w),k=new m(w,{vertex:`
attribute vec2 position;
void main() {
  gl_Position = vec4(position, 0.0, 1.0);
}`,fragment:`precision highp float;

uniform float iTime;
uniform vec2 iResolution;
uniform float iSpeed;
uniform vec3 iRayColor1;
uniform vec3 iRayColor2;
uniform float iIntensity;
uniform float iSpread;
uniform float iFlipX;
uniform float iFlipY;
uniform float iTilt;
uniform float iSaturation;
uniform float iBlend;
uniform float iFalloff;
uniform float iOpacity;

float rayStrength(vec2 raySource, vec2 rayRefDirection, vec2 coord, float seedA, float seedB, float speed) {
  vec2 sourceToCoord = coord - raySource;
  float cosAngle = dot(normalize(sourceToCoord), rayRefDirection);
  return clamp(
    (0.45 + 0.15 * sin(cosAngle * seedA + iTime * speed)) +
    (0.3 + 0.2 * cos(-cosAngle * seedB + iTime * speed)),
    0.0, 1.0) *
    clamp((iResolution.x - length(sourceToCoord)) / iResolution.x, 0.5, 1.0);
}

void main() {
  vec2 fragCoord = gl_FragCoord.xy;
  if (iFlipX > 0.5) fragCoord.x = iResolution.x - fragCoord.x;
  if (iFlipY > 0.5) fragCoord.y = iResolution.y - fragCoord.y;

  vec2 coord = vec2(fragCoord.x, iResolution.y - fragCoord.y);
  vec2 rayPos = vec2(iResolution.x * 1.1, -0.5 * iResolution.y);

  float tiltRad = iTilt * 3.14159265 / 180.0;
  float cs = cos(tiltRad);
  float sn = sin(tiltRad);
  vec2 rel = coord - rayPos;
  vec2 tiltedCoord = vec2(rel.x * cs - rel.y * sn, rel.x * sn + rel.y * cs) + rayPos;

  float halfSpread = iSpread * 0.275;
  vec2 rayRefDir1 = normalize(vec2(cos(0.785398 + halfSpread), sin(0.785398 + halfSpread)));
  vec2 rayRefDir2 = normalize(vec2(cos(0.785398 - halfSpread), sin(0.785398 - halfSpread)));

  vec4 rays1 = vec4(iRayColor1, 1.0) * rayStrength(rayPos, rayRefDir1, tiltedCoord, 36.2214, 21.11349, iSpeed);
  vec4 rays2 = vec4(iRayColor2, 1.0) * rayStrength(rayPos, rayRefDir2, tiltedCoord, 22.3991, 18.0234, iSpeed * 0.2);

  vec4 color = rays1 * (1.0 - iBlend) * 0.9 + rays2 * iBlend * 0.9;

  float distanceToLight = length(fragCoord.xy - vec2(rayPos.x, iResolution.y - rayPos.y)) / iResolution.y;
  float brightness = iIntensity * 0.4 / pow(max(distanceToLight, 0.001), iFalloff);
  color.rgb *= brightness;

  float gray = dot(color.rgb, vec3(0.299, 0.587, 0.114));
  color.rgb = mix(vec3(gray), color.rgb, iSaturation);

  color.a = max(color.r, max(color.g, color.b)) * iOpacity;
  gl_FragColor = color;
}`,uniforms:D}),A=new g(w,{geometry:O,program:k}),j=()=>{x.dpr=Math.min(window.devicePixelRatio,2);let{clientWidth:e,clientHeight:t}=v;e!==0&&t!==0&&(x.setSize(e,t),D.iResolution.value=[e*x.dpr,t*x.dpr])},M=0,N=!1,P=!1,F=document.visibilityState!==`hidden`,I=!1,L=e=>{D.iTime.value=e*.001,x.render({scene:A}),I||(I=!0,w.canvas.style.opacity=`1`)},R=e=>{if(!N&&P&&F)try{L(e),M=requestAnimationFrame(R)}catch{return}},z=()=>{!N&&P&&F&&!y&&(cancelAnimationFrame(M),M=requestAnimationFrame(R))},B=e=>{e.preventDefault(),N=!0,cancelAnimationFrame(M)},V=()=>{N=!1,I=!1,w.canvas.style.opacity=`0`,j(),y?L(0):z()};w.canvas.addEventListener(`webglcontextlost`,B),w.canvas.addEventListener(`webglcontextrestored`,V),window.addEventListener(`resize`,j);let H=_(v,e=>{let t=P;P=e,P&&!t?(j(),y?L(performance.now()):z()):P||cancelAnimationFrame(M)}),U=()=>{F=document.visibilityState!==`hidden`,F?z():cancelAnimationFrame(M)};return document.addEventListener(`visibilitychange`,U),j(),()=>{cancelAnimationFrame(M),H(),window.removeEventListener(`resize`,j),document.removeEventListener(`visibilitychange`,U),w.canvas.removeEventListener(`webglcontextlost`,B),w.canvas.removeEventListener(`webglcontextrestored`,V),C.current=null;try{w.canvas.parentNode===v&&v.removeChild(w.canvas)}catch{}try{w.getExtension(`WEBGL_lose_context`)?.loseContext()}catch{}}},[]),(0,v.useEffect)(()=>{if(!C.current)return;let t=C.current;t.iSpeed.value=e,t.iRayColor1.value=l(n),t.iRayColor2.value=l(r),t.iIntensity.value=i,t.iSpread.value=a;let[p,m]=b(o);t.iFlipX.value=p,t.iFlipY.value=m,t.iTilt.value=s,t.iSaturation.value=c,t.iBlend.value=u,t.iFalloff.value=d,t.iOpacity.value=f},[e,n,r,i,a,o,s,c,u,d,f]),(0,y.jsx)(`div`,{ref:S,className:`relative w-full h-full overflow-hidden pointer-events-none z-[3] ${x}`.trim()})},S=`/assets/badge-app-store-CVyK0T4N.svg`,C=`/assets/badge-google-play-DQTLeNbS.png`,w=`/assets/senet-mockup-BGrQ2knN.webp`,T=`https://apps.apple.com/app/senet-id/id6748773918`,E=`https://play.google.com/store/apps/details?id=com.enestech.senetid`,D=`(min-width: 768px)`,O=1.05,k=2.65,A=`inline-block transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--cs-ice)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--cs-pitch)]`;function j({supportClassName:e,badgesClassName:t}){let{t:n,rich:r}=i();return(0,y.jsxs)(y.Fragment,{children:[(0,y.jsxs)(`div`,{children:[(0,y.jsxs)(`h2`,{className:a,children:[(0,y.jsx)(`span`,{className:`block`,children:n(`app.titleLead`)}),(0,y.jsx)(`span`,{className:`block`,children:n(`app.titleTail`)})]}),(0,y.jsx)(`p`,{className:e,children:r(`app.body`)})]}),(0,y.jsx)(`div`,{className:t,children:(0,y.jsx)(M,{})})]})}function M(){let{t:e}=i();return(0,y.jsxs)(`div`,{className:`flex flex-wrap items-center gap-3`,children:[(0,y.jsx)(`a`,{href:T,target:`_blank`,rel:`noopener noreferrer`,className:A,children:(0,y.jsx)(`img`,{src:S,alt:e(`app.appStore`),className:`h-10 w-auto`,draggable:!1})}),(0,y.jsx)(`a`,{href:E,target:`_blank`,rel:`noopener noreferrer`,className:A,children:(0,y.jsx)(`img`,{src:C,alt:e(`app.playStore`),className:`h-10 w-auto`,draggable:!1})})]})}function N(){let{t:e}=i(),t=(0,v.useRef)(null),n=c(),r=d(D);return f(t,!n),(0,y.jsxs)(`section`,{ref:t,"aria-label":e(`app.label`),"data-scene":`app`,className:`cs-scene cs-px relative isolate overflow-hidden bg-[var(--cs-pitch)] text-[var(--cs-ice)]`,children:[(0,y.jsx)(`div`,{"data-placeholder":`visual`,className:`cs-px-ground pointer-events-none absolute inset-0`,"aria-hidden":!0,children:(0,y.jsx)(x,{speed:2.4,rayColor1:`#7EA0FF`,rayColor2:`#D4C4FF`,intensity:2.2,spread:.8,origin:`top-right`,tilt:-12,saturation:1.4,blend:.65,falloff:r?O:k,opacity:1})}),(0,y.jsx)(`div`,{"aria-hidden":!0,className:u}),(0,y.jsxs)(`div`,{className:`relative mx-auto hidden h-full w-full max-w-[88rem] md:block`,children:[(0,y.jsx)(`div`,{className:`cs-px-copy relative z-20 flex h-full w-1/2 flex-col justify-center gap-10 px-8 py-12 lg:gap-12 lg:px-12 lg:py-14`,children:(0,y.jsx)(j,{supportClassName:`${o} max-w-[22rem] ${s}`})}),(0,y.jsx)(`div`,{className:`cs-px-plane pointer-events-none absolute inset-y-0 right-0 z-10 w-1/2`,children:(0,y.jsx)(`img`,{src:w,alt:e(`app.phoneAlt`),className:`absolute right-4 bottom-0 w-[min(86%,62svh)] max-w-none translate-y-[33%] select-none lg:right-8`,decoding:`async`,loading:`lazy`,draggable:!1})})]}),(0,y.jsxs)(`div`,{className:`relative flex h-full flex-col md:hidden`,children:[(0,y.jsx)(`div`,{className:`cs-px-copy relative z-20 shrink-0 px-5 pt-[var(--cs-header-h)] sm:px-8`,children:(0,y.jsx)(j,{supportClassName:`${o} max-w-[22rem] ${s}`,badgesClassName:`mt-6`})}),(0,y.jsx)(`div`,{className:`cs-px-plane relative z-10 mt-5 shrink-0 px-5 sm:mt-8 sm:px-8`,children:(0,y.jsx)(`img`,{src:w,alt:e(`app.phoneAlt`),className:`block h-auto w-full select-none`,decoding:`async`,loading:`lazy`,draggable:!1})})]})]})}export{N as default};