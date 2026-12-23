import { Component, Suspense, useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { ContactShadows, Environment, Float } from '@react-three/drei'
import fallbackCake from '../assets/images/cake-belgian-truffle.jpg'

class WebGLErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false }
  }
  static getDerivedStateFromError() {
    return { hasError: true }
  }
  render() {
    if (this.state.hasError) {
      return (
        <div
          style={{
            width: '100%',
            height: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '2rem',
          }}
        >
          <img
            src={fallbackCake}
            alt="Luxury artisanal cake"
            style={{
              maxHeight: '100%',
              maxWidth: '100%',
              borderRadius: '14px',
              boxShadow: '0 30px 70px rgba(0,0,0,0.45)',
              objectFit: 'cover',
            }}
          />
        </div>
      )
    }
    return this.props.children
  }
}

function Strawberry({ position, rotation = [0, 0, 0], scale = 1 }) {
  return (
    <group position={position} rotation={rotation} scale={scale}>
      <mesh castShadow>
        <coneGeometry args={[0.13, 0.28, 20]} />
        <meshPhysicalMaterial color="#A81C2E" roughness={0.28} clearcoat={0.55} clearcoatRoughness={0.2} />
      </mesh>
      <mesh position={[0, -0.06, 0]} scale={[1, 0.72, 1]} castShadow>
        <sphereGeometry args={[0.125, 20, 16]} />
        <meshPhysicalMaterial color="#9E1627" roughness={0.28} clearcoat={0.55} clearcoatRoughness={0.2} />
      </mesh>
      {/* Leaf crown */}
      <mesh position={[0, -0.145, 0]} rotation={[Math.PI, 0, 0]}>
        <coneGeometry args={[0.11, 0.05, 6]} />
        <meshStandardMaterial color="#3A6234" roughness={0.65} />
      </mesh>
    </group>
  )
}

function ChocolateCurl({ position, rotation }) {
  return (
    <mesh position={position} rotation={rotation} castShadow>
      <torusGeometry args={[0.12, 0.025, 10, 24, Math.PI * 1.4]} />
      <meshPhysicalMaterial color="#2C160E" roughness={0.22} metalness={0.08} clearcoat={0.45} />
    </mesh>
  )
}

function CakeModel({
  frostingColor = '#F7ECE0',
  secondaryColor = '#3B2118',
  accentColor = '#D6AD72',
  tiers = 3,
  showStrawberries = true,
  interactive = true,
}) {
  const groupRef = useRef()

  const bottomRosettes = useMemo(() => {
    const items = []
    const count = 18
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2
      items.push([Math.cos(a) * 1.38, -0.02, Math.sin(a) * 1.38])
    }
    return items
  }, [])

  const midRosettes = useMemo(() => {
    const items = []
    const count = 14
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2
      items.push([Math.cos(a) * 1.02, 0.62, Math.sin(a) * 1.02])
    }
    return items
  }, [])

  const drips = useMemo(() => {
    const items = []
    const count = 16
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2
      const len = 0.14 + (i % 3) * 0.08
      const r = tiers >= 3 ? 0.72 : 1.02
      const yBase = tiers >= 3 ? 1.56 : 1.08
      items.push({ x: Math.cos(a) * r, y: yBase - len / 2, z: Math.sin(a) * r, len })
    }
    return items
  }, [tiers])

  useFrame((state, delta) => {
    if (!groupRef.current) return
    groupRef.current.rotation.y += delta * 0.24
    if (interactive) {
      const targetX = state.pointer.y * 0.12
      const targetZ = -state.pointer.x * 0.06
      groupRef.current.rotation.x += (targetX - groupRef.current.rotation.x) * 0.04
      groupRef.current.rotation.z += (targetZ - groupRef.current.rotation.z) * 0.04
    }
  })

  const topY = tiers >= 3 ? 1.62 : tiers === 2 ? 1.15 : 0.68

  return (
    <group ref={groupRef} position={[0, -0.55, 0]}>
      {/* Champagne Gold Cake Stand */}
      <group position={[0, -0.42, 0]}>
        <mesh position={[0, 0.34, 0]} receiveShadow castShadow>
          <cylinderGeometry args={[1.68, 1.62, 0.09, 64]} />
          <meshStandardMaterial color={accentColor} metalness={0.82} roughness={0.22} />
        </mesh>
        <mesh position={[0, 0.08, 0]} castShadow>
          <cylinderGeometry args={[0.24, 0.36, 0.48, 32]} />
          <meshStandardMaterial color={accentColor} metalness={0.85} roughness={0.2} />
        </mesh>
        <mesh position={[0, -0.18, 0]} receiveShadow castShadow>
          <cylinderGeometry args={[0.78, 0.86, 0.08, 48]} />
          <meshStandardMaterial color={accentColor} metalness={0.84} roughness={0.22} />
        </mesh>
      </group>

      {/* Tier 1 (Bottom) */}
      <mesh position={[0, 0.27, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[1.38, 1.4, 0.66, 64]} />
        <meshPhysicalMaterial color={frostingColor} roughness={0.55} clearcoat={0.08} />
      </mesh>
      {/* Gold trim band */}
      <mesh position={[0, -0.04, 0]}>
        <torusGeometry args={[1.4, 0.02, 16, 80]} />
        <meshStandardMaterial color={accentColor} metalness={0.9} roughness={0.18} />
      </mesh>

      {/* Bottom Rosettes */}
      {bottomRosettes.map((pos, i) => (
        <mesh key={`br-${i}`} position={pos} castShadow>
          <sphereGeometry args={[0.095, 16, 16]} />
          <meshStandardMaterial color={frostingColor} roughness={0.52} />
        </mesh>
      ))}

      {/* Tier 2 (Middle) */}
      {tiers >= 2 && (
        <>
          <mesh position={[0, 0.88, 0]} castShadow receiveShadow>
            <cylinderGeometry args={[1.02, 1.04, 0.56, 64]} />
            <meshPhysicalMaterial color={secondaryColor} roughness={0.34} clearcoat={0.28} />
          </mesh>
          <mesh position={[0, 0.61, 0]}>
            <torusGeometry args={[1.04, 0.018, 16, 64]} />
            <meshStandardMaterial color={accentColor} metalness={0.9} roughness={0.18} />
          </mesh>
          {midRosettes.map((pos, i) => (
            <mesh key={`mr-${i}`} position={pos} castShadow>
              <sphereGeometry args={[0.072, 14, 14]} />
              <meshStandardMaterial color={frostingColor} roughness={0.52} />
            </mesh>
          ))}
        </>
      )}

      {/* Tier 3 (Top) */}
      {tiers >= 3 && (
        <>
          <mesh position={[0, 1.38, 0]} castShadow receiveShadow>
            <cylinderGeometry args={[0.72, 0.74, 0.46, 64]} />
            <meshPhysicalMaterial color={frostingColor} roughness={0.52} clearcoat={0.1} />
          </mesh>
          {/* Top chocolate glaze cap */}
          <mesh position={[0, 1.6, 0]} castShadow receiveShadow>
            <cylinderGeometry args={[0.725, 0.725, 0.055, 64]} />
            <meshPhysicalMaterial color={secondaryColor} roughness={0.16} clearcoat={0.85} clearcoatRoughness={0.12} />
          </mesh>
        </>
      )}

      {/* Glossy Chocolate Drips */}
      {tiers >= 2 &&
        drips.map((d, i) => (
          <mesh key={`drip-${i}`} position={[d.x, d.y, d.z]} castShadow>
            <capsuleGeometry args={[0.036, d.len, 8, 12]} />
            <meshPhysicalMaterial color={secondaryColor} roughness={0.16} clearcoat={0.82} />
          </mesh>
        ))}

      {/* Strawberries on Top */}
      {showStrawberries && (
        <>
          <Strawberry position={[0, topY + 0.16, 0]} rotation={[0.1, 0, Math.PI]} scale={1.15} />
          <Strawberry position={[0.28, topY + 0.12, 0.18]} rotation={[0.35, 0.4, Math.PI - 0.25]} scale={0.95} />
          <Strawberry position={[-0.26, topY + 0.12, 0.2]} rotation={[0.3, -0.5, Math.PI + 0.2]} scale={0.92} />
          <Strawberry position={[0.05, topY + 0.12, -0.3]} rotation={[-0.3, 0.2, Math.PI]} scale={0.95} />
        </>
      )}

      {/* Chocolate Curls */}
      <ChocolateCurl position={[0.45, topY + 0.08, -0.22]} rotation={[0.3, 0.6, 0.4]} />
      <ChocolateCurl position={[-0.42, topY + 0.08, -0.18]} rotation={[-0.2, -0.8, 0.3]} />

      {/* Gold Leaf Spheres */}
      {[
        [0.48, topY + 0.05, 0.25],
        [-0.44, topY + 0.05, 0.28],
        [0.18, topY + 0.05, 0.44],
        [-0.22, topY + 0.05, -0.4],
      ].map((p, i) => (
        <mesh key={`gp-${i}`} position={p}>
          <sphereGeometry args={[0.04, 16, 16]} />
          <meshStandardMaterial color={accentColor} metalness={0.95} roughness={0.12} />
        </mesh>
      ))}
    </group>
  )
}

function FloatingPearls() {
  return (
    <>
      <Float speed={1.8} rotationIntensity={0.4} floatIntensity={0.9}>
        <mesh position={[-2.1, 0.9, -0.6]}>
          <sphereGeometry args={[0.09, 20, 20]} />
          <meshStandardMaterial color="#D6AD72" metalness={0.92} roughness={0.16} />
        </mesh>
      </Float>
      <Float speed={2.1} rotationIntensity={0.5} floatIntensity={1.1}>
        <mesh position={[2.2, 0.4, -0.4]}>
          <sphereGeometry args={[0.12, 20, 20]} />
          <meshStandardMaterial color="#DFA9A0" metalness={0.4} roughness={0.35} />
        </mesh>
      </Float>
      <Float speed={1.6} rotationIntensity={0.3} floatIntensity={0.7}>
        <Strawberry position={[1.95, 1.45, 0.3]} rotation={[0.5, 0.2, 2.5]} scale={0.75} />
      </Float>
      <Float speed={1.9} rotationIntensity={0.35} floatIntensity={0.85}>
        <Strawberry position={[-1.95, -0.35, 0.5]} rotation={[-0.4, 0.6, 2.2]} scale={0.68} />
      </Float>
    </>
  )
}

export default function Hero3D({
  frostingColor = '#F7ECE0',
  secondaryColor = '#3B2118',
  accentColor = '#D6AD72',
  tiers = 3,
  showStrawberries = true,
  showFloating = true,
  cameraPosition = [0, 1.15, 5.4],
}) {
  return (
    <WebGLErrorBoundary>
      <Canvas
        shadows
        dpr={[1, 2]}
        camera={{ position: cameraPosition, fov: 38 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <ambientLight intensity={0.55} color="#FFF5E9" />
        <spotLight
          position={[5, 8, 5]}
          angle={0.38}
          penumbra={0.8}
          intensity={1.7}
          color="#FFF2DF"
          castShadow
        />
        <pointLight position={[-5, 3, -3]} intensity={0.85} color="#D6AD72" />
        <pointLight position={[0, -2, 4]} intensity={0.45} color="#DFA9A0" />

        <Suspense fallback={null}>
          <CakeModel
            frostingColor={frostingColor}
            secondaryColor={secondaryColor}
            accentColor={accentColor}
            tiers={tiers}
            showStrawberries={showStrawberries}
          />
          {showFloating && <FloatingPearls />}
          <ContactShadows
            position={[0, -1.2, 0]}
            opacity={0.42}
            scale={7}
            blur={2.4}
            far={4}
            color="#120906"
          />
          <Environment preset="studio" environmentIntensity={0.45} />
        </Suspense>
      </Canvas>
    </WebGLErrorBoundary>
  )
}
