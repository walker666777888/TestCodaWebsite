"use client";

import { ShaderBackdrop } from "./ShaderBackdrop";

/**
 * MOIRÉ FOIL: two sets of hairline rings, one drifting on its own, one held by the pointer. Where they overlap
 * they interfere into slow hyperbolic fringes; each colour channel sees the rings at a hair different pitch, so
 * the fringes split into a holographic foil. Pure arithmetic, no noise, no textures.
 */
const FRAG = `
void main(){
  vec2 uv=gl_FragCoord.xy/uRes;
  float asp=uRes.x/uRes.y;
  vec2 p=vec2(uv.x*asp,uv.y);
  float t=uT*.1;

  // two ring centres: one wanders on its own, one follows the pointer
  vec2 s1=vec2(asp*(.3+.07*sin(t)),.38+.09*cos(t*.8));
  vec2 s2=vec2(uMouse.x*asp,uMouse.y*.9+.05);
  float d1=length(p-s1);
  float d2=length(p-s2);

  // the foil: the same rings at three slightly different pitches, one per colour channel
  const float F=190.;
  vec3 ch;
  for(int i=0;i<3;i++){
    float k=F*(1.+.011*float(i));
    float a=sin(d1*k);
    float b=sin(d2*k);
    ch[i]=.5+.5*a*b;
  }
  ch=pow(clamp(ch,0.,1.),vec3(4.2));
  float lum=max(ch.r,max(ch.g,ch.b));

  // tint the foil with the six lines, walking with the fringes
  vec3 tint=ramp(fract((d1-d2)*1.4+t*.25+.1*sin(d1*6.)));
  vec3 col=ch*.45+vec3(lum)*tint*1.25;
  // on the light ground the foil goes deeper, so it still reads as ink
  col*=mix(.6,1.,uDark);

  // a glint where the pointer sits
  float glint=exp(-pow(length(p-s2)*2.4,2.));
  col+=glint*.18*tint;

  float mask=1.-smoothstep(.08,.8,uv.y);
  float a=mask*uStrength*(.35+.65*smoothstep(.0,.6,lum+glint));

  float g=hash(gl_FragCoord.xy+fract(uT)*61.)-.5;
  col+=g*.04;
  gl_FragColor=vec4(col*a,a);
}
`;

export function MoireFoil() {
  return <ShaderBackdrop frag={FRAG} scale={0.75} strengthDark={0.62} strengthLight={0.6} />;
}
