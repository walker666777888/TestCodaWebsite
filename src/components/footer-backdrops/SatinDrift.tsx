"use client";

import { ShaderBackdrop } from "./ShaderBackdrop";

/**
 * SATIN DRIFT: liquid silk in the six line colours. A domain-warped noise field folded into satin contours,
 * leaning toward the pointer. (Saved variant: call it by name to bring it back.)
 */
const FRAG = `void main(){
  vec2 uv=gl_FragCoord.xy/uRes;
  float asp=uRes.x/uRes.y;
  vec2 p=vec2(uv.x*asp*.55,uv.y*1.1)*1.0;
  float t=uT*.07;

  // the pointer pulls the cloth toward it
  vec2 m=vec2(uMouse.x*asp*.55,uMouse.y*1.1);
  vec2 d=p-m;
  float pull=exp(-dot(d,d)*2.2);
  p+=d*-.35*pull;

  // domain warp: noise bent by noise, folded twice
  vec2 q=vec2(fbm(p+vec2(0.,t)),fbm(p+vec2(5.2,1.3)-t));
  vec2 r=vec2(fbm(p+1.6*q+vec2(1.7,9.2)+t*.8),fbm(p+1.6*q+vec2(8.3,2.8)-t*.6));
  float f=fbm(p+1.8*r);

  // body colour walks the six lines
  vec3 col=ramp((f-.32)*3.2+r.x*.25);
  // satin: thin bright contours along the folds, and a soft sheen
  float fold=f*26.+r.y*5.;
  float ridge=pow(.5+.5*sin(fold),18.);
  col+=ridge*.42;
  col=mix(col,vec3(1.),pull*.12);

  // shade the folds so it reads as cloth, not a flat gradient
  float shade=smoothstep(.25,.85,f);
  col*=.9+.3*shade;

  // fades out toward the top (the links), builds toward the wordmark
  float h=uv.y;
  float mask=1.-smoothstep(.1,.75,h);
  float a=mask*uStrength;
  a*=.7+.3*smoothstep(.2,.8,f);

  // fine grain
  float g=hash(gl_FragCoord.xy+fract(uT)*61.)-.5;
  col+=g*.05;

  gl_FragColor=vec4(col*a,a);
}
`;

export function SatinDrift() {
  return <ShaderBackdrop frag={FRAG} scale={0.4} strengthDark={0.78} strengthLight={0.6} />;
}
