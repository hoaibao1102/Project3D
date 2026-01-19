import { Canvas } from '@react-three/fiber'
import { OrbitControls, Environment } from '@react-three/drei'
import { CarModel } from './Car.jsx'
import { EnvironmentModel } from './Environment.jsx'
import { useState, useRef, useEffect } from 'react'
import { CameraMove } from './CameraMove.jsx'

const CAMERA_VIEWS = {
  exterior: {
    position: [0, 7, 8],
    target: [0, 1, 0],
  },
  steering: {
    position: [0.69, 2.15, -0.67],
    target: [0.7, 2.1, -0.2],
  },
}

export default function App() {
  const [rotate, setRotate] = useState(true)
  const [view, setView] = useState(CAMERA_VIEWS.exterior)
  const controlsRef = useRef()


  const handleViewChange = (newView) => {
    setRotate(false)
    setView(newView)
  }

  return (
    <>
      <Canvas shadows camera={{ position: [0, 4, 8], fov: 45 }} style={{ width: '100vw', height: '100vh', display: 'block' }}>
        {/* Lighting */}
        <Environment preset="dawn" background backgroundBlurriness={0.2} />
        <ambientLight intensity={0.3} />
        <directionalLight position={[5, 5, 5]} castShadow intensity={0.5} />
        {/* <axesHelper args={[5]} />
        <gridHelper args={[10, 10]} /> */}
        <ambientLight />

        {/* Background Environment */}
        <EnvironmentModel positions={[[0, -2, 0], [0, -2, 205], [0, -2, -205]]} scale={5} />

        <CameraMove view={view} controlsRef={controlsRef} animate={true} duration={1} />

        <CarModel onMarkerClick={(p) => handleViewChange({ position: p[1], target: p[0] })} />

        {/* Controls */}
        <OrbitControls
          ref={controlsRef}
          target={[0, 1, 0]}
          autoRotate={rotate}
          autoRotateSpeed={1}
          enablePan={false}
          maxPolarAngle={Math.PI / 2}
        />
      </Canvas>
      <div style={{ position: 'absolute', top: 20, left: 20, zIndex: 1 }}>
        <button onClick={() => handleViewChange(CAMERA_VIEWS.steering)}>
          Steering View
        </button>
        <button onClick={() => handleViewChange(CAMERA_VIEWS.exterior)}>
          Exterior View
        </button>
        <button onClick={() => setRotate(!rotate)}>
          {rotate ? 'Stop Rotation' : 'Start Rotation'}
        </button>
      </div>
    </>
  )
}
