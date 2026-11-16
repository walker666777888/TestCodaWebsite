"use client";

import { ShaderBackdrop } from "./ShaderBackdrop";

/**
 * STATION POP (playful & colourful): six bold blobs in the line colours drift and merge like gooey stations,
 * and one more follows the pointer. Flat colour, crisp edge, a lighter core.
 */
const FRAG = `
void main(){
  vec2 uv=gl_FragCoord.xy/uRes;
  float asp=uRes.x/uRes.y;
  vec2 p=vec2(uv.x*asp,uv.y);
  float t=uT*.35;

  float field=0.;
  vec3 acc=vec3(0.);
  for(int i=0;i<6;i++){
    float fi=float(i);
    vec2 c=vec2(asp*(.5+.44*sin(t*.55+fi*2.1)),.2+.17*sin(t*.8+fi*2.7));
    float rr=.085+.022*sin(fi*3.+t*1.2);
    vec2 dd=p-c;
    float f=rr*rr/(dot(dd,dd)+.0005);
    field+=f;
    acc+=uC[i]*f;
  }
  // the pointer's own blob
  vec2 m=vec2(uMouse.x*asp,uMouse.y*.9);
  vec2 dm=p-m;
  float fm=.0085/(dot(dm,dm)+.0005);
  field+=fm;
  acc+=ramp(fract(uT*.05))*fm;

  vec3 col=acc/field;
  float edge=smoothstep(.96,1.04,field);
  float core=smoothstep(1.7,2.6,field);
  col=mix(col,mix(col,vec3(1.),.45),core);
  col=mix(col*.82,col,uDark);

  float a=edge*uStrength*(1.-smoothstep(.12,.9,uv.y));
  float g=hash(gl_FragCoord.xy+fract(uT)*61.)-.5;
  col+=g*.03;
  gl_FragColor=vec4(col*a,a);
}
`;

export function StationPop() {
  return <ShaderBackdrop frag={FRAG} scale={0.5} strengthDark={0.8} strengthLight={0.78} />;
}
