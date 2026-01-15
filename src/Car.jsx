import * as THREE from 'three'
import { useLayoutEffect, useRef } from 'react'
import { useGLTF } from '@react-three/drei'

export function CarModel() {
    const ref = useRef()
    const { scene } = useGLTF('/model/car.glb')

    // Auto on ground
    useLayoutEffect(() => {
        const box = new THREE.Box3().setFromObject(ref.current)
        const yOffset = box.min.y
        ref.current.position.y -= yOffset
    }, [])

    return (
        <primitive
            ref={ref}
            object={scene}
            scale={0.4}
            position={[0, 0, 0]}
        />
    )
}
