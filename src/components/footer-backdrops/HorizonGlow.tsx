"use client";

import { ShaderBackdrop } from "./ShaderBackdrop";

/**
 * HORIZON GLOW (dark & cinematic): a light source just below the edge of the page. A hot core, a thin arc of
 * horizon, and slow god-rays fanning up through the wordmark, tinted along the six lines.
 */
const FRAG = `
void main(){
  vec2 uv=gl_FragCoord.xy/uRes;
  float asp=uRes.x/uRes.y;
  float t=uT*.12;

  vec2 s=vec2((uMouse.x-.5)*.35,-.2);
  vec2 p=vec2((uv.x-.5)*asp,uv.y)-s;
  float r=length(p);
  float ang=atan(p.x,p.y);

  float rays=noise(vec2(ang*7.+t,1.))*.6+noise(vec2(ang*19.-t*1.4,5.))*.4;
  rays=pow(rays,2.4);
  float core=exp(-r*r*6.);
  float fall=exp(-r*1.9);
  float arc=exp(-pow((r-.62)*13.,2.));
  float arc2=exp(-pow((r-.9)*20.,2.))*.5;

  vec3 tint=ramp(.5+ang*.55+.12*sin(t*1.3));
  vec3 hot=mix(tint,vec3(1.,.96,.9),.55);
  vec3 col=hot*core*1.3+tint*(rays*fall*1.15+arc*.8+arc2);
  col=mix(col*.75,col,uDark);

  float lum=max(col.r,max(col.g,col.b));
  float a=clamp(lum,0.,1.)*uStrength*(1.-smoothstep(.15,.95,uv.y));
  float g=hash(gl_FragCoord.xy+fract(uT)*61.)-.5;
  col+=g*.04;
  gl_FragColor=vec4(col*a,a);
}
`;

export function HorizonGlow() {
  return <ShaderBackdrop frag={FRAG} scale={0.5} strengthDark={1} strengthLight={0.85} />;
}
