import { useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

// Stylised open-sea surface: layered waves, sun glints, fresnel and horizon fog.
export default function Water({ size = 260, sunDir = [0.5, 0.45, -0.6], fogColor = '#eaf1f7', speed = 1 }) {
  const mat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        transparent: false,
        uniforms: {
          uTime: { value: 0 },
          uSun: { value: new THREE.Vector3(...sunDir).normalize() },
          uDeep: { value: new THREE.Color('#0d2c5e') },
          uShallow: { value: new THREE.Color('#2a77ad') },
          uSky: { value: new THREE.Color('#c9def0') },
          uFog: { value: new THREE.Color(fogColor) },
          uFlow: { value: 0 },
        },
        vertexShader: /* glsl */ `
          uniform float uTime; uniform float uFlow;
          varying vec3 vW; varying vec2 vP;
          float h(vec2 p){ return sin(p.x*.31+uTime*.7)*.03 + sin(p.y*.43-uTime*.9+p.x*.17)*.025; }
          void main(){
            vec3 p = position;
            vec2 q = p.xy + vec2(uFlow, 0.);
            p.z += h(q);
            vec4 w = modelMatrix * vec4(p,1.);
            vW = w.xyz; vP = q;
            gl_Position = projectionMatrix * viewMatrix * w;
          }`,
        fragmentShader: /* glsl */ `
          uniform float uTime; uniform vec3 uSun, uDeep, uShallow, uSky, uFog;
          varying vec3 vW; varying vec2 vP;
          float hash(vec2 p){ p = fract(p*vec2(123.34,456.21)); p += dot(p,p+45.32); return fract(p.x*p.y); }
          float noise(vec2 p){ vec2 i=floor(p), f=fract(p); vec2 u=f*f*(3.-2.*f);
            return mix(mix(hash(i),hash(i+vec2(1,0)),u.x), mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),u.x), u.y); }
          float height(vec2 p){
            float t = uTime;
            float h = 0.;
            h += noise(p*.35 + vec2(t*.05, t*.02)) * .5;
            h += noise(mat2(.8,-.6,.6,.8)*p*.9 - vec2(t*.08, -t*.05)) * .25;
            h += noise(mat2(.6,.8,-.8,.6)*p*2.1 + vec2(t*.13, t*.11)) * .12;
            h += noise(p*4.7 - vec2(t*.21, t*.07)) * .06;
            h += noise(mat2(.8,.6,-.6,.8)*p*9.3 + vec2(-t*.3, t*.27)) * .03;
            return h;
          }
          void main(){
            vec2 p = vP;
            float e = .06;
            float h0 = height(p);
            float d = length(vW.xz - cameraPosition.xz);
            float k = mix(1.4, .35, smoothstep(6., 60., d));   // calm the normals with distance (no aliasing)
            vec3 N = normalize(vec3((h0 - height(p + vec2(e,0.))) * k / e * .35, 1., (h0 - height(p + vec2(0.,e))) * k / e * .35));
            vec3 V = normalize(cameraPosition - vW);
            float fres = pow(1. - max(dot(N,V),0.), 5.);
            vec3 col = mix(uDeep, uShallow, clamp(h0*1.15 - .15, 0., 1.));
            col = mix(col, uSky, fres*.7);
            vec3 R = reflect(-uSun, N);
            float sp = max(dot(R,V),0.);
            col += vec3(1.,.97,.9) * (pow(sp, 220.)*1.6 + pow(sp, 30.)*.12);
            float fog = smoothstep(22., 135., d);
            col = mix(col, uFog, fog);
            gl_FragColor = vec4(col, 1.);
            #include <colorspace_fragment>
          }`,
      }),
    [fogColor],
  )
  useFrame((s, dt) => {
    mat.uniforms.uTime.value = s.clock.elapsedTime
    mat.uniforms.uFlow.value += dt * 0.35 * speed
  })
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} material={mat} frustumCulled={false}>
      <planeGeometry args={[size, size, 220, 220]} />
    </mesh>
  )
}

// Foam wake streaming from the stern, plus bow wave.
export function Wake({ length = 22, width = 2.2, position = [0, 0.02, 0], rotation = 0 }) {
  const mat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        uniforms: { uTime: { value: 0 } },
        vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
        fragmentShader: `
          uniform float uTime; varying vec2 vUv;
          float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
          float noise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
            return mix(mix(hash(i),hash(i+vec2(1,0)),f.x), mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x), f.y); }
          void main(){
            float along = 1. - vUv.x;          // 0 at stern → 1 far behind
            float across = abs(vUv.y - .5) * 2.;
            float spread = .25 + along * .75;
            float edge = 1. - smoothstep(spread*.55, spread, across);
            float core = 1. - smoothstep(0., .35 + along*.4, across);
            vec2 q = vec2(along*14. + uTime*1.6, vUv.y*7.);
            float n = noise(q) * .6 + noise(q*2.3) * .4;
            float foam = smoothstep(.45, .8, n) * edge + core * .35 * (1. - along);
            float a = foam * (1. - smoothstep(.1, 1., along)) * .85;
            gl_FragColor = vec4(vec3(.97,.99,1.), a);
          }`,
      }),
    [],
  )
  useFrame((s) => (mat.uniforms.uTime.value = s.clock.elapsedTime))
  return (
    <mesh position={position} rotation={[-Math.PI / 2, 0, rotation]} material={mat}>
      <planeGeometry args={[length, width, 1, 1]} />
    </mesh>
  )
}
