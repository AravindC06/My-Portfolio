import { useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'

const vertex = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`

// Domain-warped fbm "light leak" — molten amber smoke over ink, lit by the pointer.
const fragment = /* glsl */ `
  precision highp float;
  uniform float uTime;
  uniform vec2 uMouse;
  uniform vec2 uRes;
  uniform float uReveal;
  uniform float uScroll;
  varying vec2 vUv;

  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123); }
  float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1, 0)), u.x),
               mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), u.x), u.y);
  }
  float fbm(vec2 p) {
    float v = 0.0, a = 0.5;
    mat2 r = mat2(0.8, -0.6, 0.6, 0.8);
    for (int i = 0; i < 6; i++) { v += a * noise(p); p = r * p * 2.02; a *= 0.5; }
    return v;
  }

  void main() {
    float aspect = uRes.x / uRes.y;
    vec2 p = vUv - 0.5;
    p.x *= aspect;
    p *= 1.0 - uScroll * 0.35;
    vec2 m = uMouse - 0.5;
    m.x *= aspect;

    float t = uTime * 0.05;
    vec2 q = vec2(fbm(p * 1.5 + t), fbm(p * 1.5 - t + 3.1));
    vec2 r = vec2(fbm(p * 1.8 + q * 2.0 + vec2(1.7, 9.2) + t * 1.4),
                  fbm(p * 1.8 + q * 2.0 + vec2(8.3, 2.8) - t));
    float f = fbm(p * 1.3 + r * 2.2 + m * 0.25);

    float glow = exp(-length(p - m * 0.9) * 2.6);

    vec3 ink   = vec3(0.039, 0.035, 0.031);
    vec3 ember = vec3(0.45, 0.14, 0.06);
    vec3 amber = vec3(0.91, 0.64, 0.24);

    vec3 col = mix(ink, ember, smoothstep(0.38, 0.9, f) * 0.6);
    col = mix(col, amber, smoothstep(0.62, 1.05, f + r.x * 0.35) * 0.55);
    col += amber * glow * 0.22 * smoothstep(0.3, 0.8, f);

    // anamorphic streak across the frame
    col += amber * 0.05 * exp(-abs(p.y - m.y * 0.4) * 14.0) * smoothstep(0.4, 0.9, f);

    float vig = smoothstep(1.25, 0.2, length(p * vec2(0.75, 1.15)));
    col *= vig;

    col += (hash(vUv * uRes + fract(uTime) * 97.0) - 0.5) * 0.035;
    col *= uReveal * (1.0 - uScroll * 0.6);
    gl_FragColor = vec4(col, 1.0);
  }
`

function Smoke({ revealed, scrollRef }) {
  const material = useRef(null)
  const { size } = useThree()
  const mouse = useRef({ x: 0.5, y: 0.5 })

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0.5, 0.5) },
      uRes: { value: new THREE.Vector2(1, 1) },
      uReveal: { value: 0 },
      uScroll: { value: 0 },
    }),
    [],
  )

  useEffect(() => {
    const move = (e) => {
      mouse.current.x = e.clientX / window.innerWidth
      mouse.current.y = 1 - e.clientY / window.innerHeight
    }
    window.addEventListener('pointermove', move)
    return () => window.removeEventListener('pointermove', move)
  }, [])

  useFrame((_, delta) => {
    const u = material.current.uniforms
    u.uTime.value += delta
    u.uRes.value.set(size.width, size.height)
    u.uMouse.value.lerp(mouse.current, 0.04)
    u.uReveal.value += ((revealed ? 1 : 0) - u.uReveal.value) * Math.min(1, delta * 1.2)
    u.uScroll.value = scrollRef.current
  })

  return (
    <mesh frustumCulled={false}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial ref={material} vertexShader={vertex} fragmentShader={fragment} uniforms={uniforms} />
    </mesh>
  )
}

/** Full-bleed WebGL backdrop. Stops rendering when scrolled out of view. */
export default function HeroCanvas({ revealed, scrollRef }) {
  const wrap = useRef(null)
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting))
    io.observe(wrap.current)
    return () => io.disconnect()
  }, [])

  return (
    <div ref={wrap} className="absolute inset-0" aria-hidden="true">
      <Canvas
        frameloop={visible ? 'always' : 'never'}
        dpr={[1, 1.5]}
        gl={{ antialias: false, alpha: false, powerPreference: 'high-performance' }}
      >
        <Smoke revealed={revealed} scrollRef={scrollRef} />
      </Canvas>
    </div>
  )
}
