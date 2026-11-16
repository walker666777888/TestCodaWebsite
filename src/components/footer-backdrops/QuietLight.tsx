"use client";

import { ShaderBackdrop } from "./ShaderBackdrop";

/**
 * QUIET LIGHT (calm & minimal): one soft pool of light that breathes slowly behind the wordmark, a faint
 * second glow under the pointer, and fine grain. Nothing else.
 */
const FRAG = `
void main(){
  vec2 uv=gl_FragCoord.xy/uRes;
  float asp=uRes.x/uRes.y;
  vec2 p=vec2(uv.x*asp,uv.y);
  float t=uT*.15;

  vec2 c=vec2(asp*(.6+.05*sin(t)),.04+.04*cos(t*.7));
  float d=length((p-c)*vec2(.62,1.));
  float glow=exp(-d*d*3.4);

  vec2 m=vec2(uMouse.x*asp,uMouse.y*.9);
  float d2=length((p-m)*vec2(.8,1.));
  float glow2=exp(-d2*d2*10.)*.32;

  vec3 tint=mix(uC[1],uC[0],.5+.5*sin(t*.8+p.x*1.2));
  vec3 col=mix(tint*.95,mix(tint,vec3(1.),.4),uDark);

  float a=(glow*.85+glow2)*uStrength*(1.-smoothstep(.1,.9,uv.y));
  float g=hash(gl_FragCoord.xy+fract(uT)*61.)-.5;
  col+=g*.05;
  gl_FragColor=vec4(col*a,a);
}
`;

export function QuietLight() {
  return <ShaderBackdrop frag={FRAG} scale={0.35} strengthDark={0.7} strengthLight={0.55} />;
}
