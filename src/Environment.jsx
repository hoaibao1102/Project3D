import { useGLTF } from '@react-three/drei'

export function EnvironmentModel() {
    const { scene } = useGLTF('/model/road.glb')

    return (
        <primitive
            object={scene}
            scale={5}
            position={[0, -2, 0]}
        />
    )
}
