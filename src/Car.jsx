
import * as THREE from 'three'
import { useLayoutEffect, useRef } from 'react'
import { useGLTF } from '@react-three/drei'


export function CarModel({ onMarkerClick }) {
    const ref = useRef()
    const { scene } = useGLTF('/model/car.glb')

    // Auto on ground
    useLayoutEffect(() => {
        const box = new THREE.Box3().setFromObject(ref.current)
        const yOffset = box.min.y
        ref.current.position.y -= yOffset

        // Fix transparent windows
        ref.current.traverse((child) => {
            if (child.isMesh && child.material) {
                if (child.material.transparent) {
                    child.material.depthWrite = true
                }
            }
        })
    }, [])

    // Marker position 
    const mPositions = [
        [[1.7, 1.7, 0], [3, 0, 3]],
        [[1.7, 1.3, 4], [3, 3, 5]],
        [[2, 0.5, 3], [3, 3, 5]],
        [[-0.2, 1.5, 4.5], [0.2, 1, 6]]
    ]
    const [doorMarker, signalMarker, tireMarker, logoMarker] = mPositions;
    return (
        <>
            <primitive
                ref={ref}
                object={scene}
                scale={0.4}
                position={[0, 0, 0]}
            />
            {/* door marker*/}
            <group>
                <mesh
                    position={doorMarker[0]}
                    onClick={() => onMarkerClick(doorMarker)}
                    castShadow
                >
                    <sphereGeometry args={[0.1, 32, 32]} />
                    <meshBasicMaterial
                        color="white"
                        transparent
                        opacity={0.25}
                    />
                </mesh>

                <mesh
                    position={doorMarker[0]}
                    onClick={() => onMarkerClick(doorMarker)}
                >
                    <sphereGeometry args={[0.05, 32, 32]} />
                    <meshBasicMaterial color="white" />
                </mesh>
            </group>
            {/* Signal marker*/}
            <group>
                <mesh
                    position={signalMarker[0]}
                    onClick={() => onMarkerClick(signalMarker)}
                    castShadow
                >
                    <sphereGeometry args={[0.1, 32, 32]} />
                    <meshBasicMaterial
                        color="white"
                        transparent
                        opacity={0.25}
                    />
                </mesh>

                <mesh
                    position={signalMarker[0]}
                    onClick={() => onMarkerClick(signalMarker)}
                >
                    <sphereGeometry args={[0.05, 32, 32]} />
                    <meshBasicMaterial color="white" />
                </mesh>
            </group>
            {/* tire marker*/}
            <group>
                <mesh
                    position={tireMarker[0]}
                    onClick={() => onMarkerClick(tireMarker)}
                    castShadow
                >
                    <sphereGeometry args={[0.1, 32, 32]} />
                    <meshBasicMaterial
                        color="white"
                        transparent
                        opacity={0.25}
                    />
                </mesh>

                <mesh
                    position={tireMarker[0]}
                    onClick={() => onMarkerClick(tireMarker)}
                >
                    <sphereGeometry args={[0.05, 32, 32]} />
                    <meshBasicMaterial color="white" />
                </mesh>
            </group>
            {/* logo marker*/}
            <group>
                <mesh
                    position={logoMarker[0]}
                    onClick={() => onMarkerClick(logoMarker)}
                    castShadow
                >
                    <sphereGeometry args={[0.1, 32, 32]} />
                    <meshBasicMaterial
                        color="white"
                        transparent
                        opacity={0.25}
                    />
                </mesh>

                <mesh
                    position={logoMarker[0]}
                    onClick={() => onMarkerClick(logoMarker)}
                >
                    <sphereGeometry args={[0.05, 32, 32]} />
                    <meshBasicMaterial color="white" />
                </mesh>
            </group>
        </>
    )
}
