
import { useGLTF, Clone } from '@react-three/drei'

export function EnvironmentModel({ positions = [[0, -2, 0]], scale = 5 }) {
    const { scene } = useGLTF('/model/road.glb')

    return (
        <>
            {positions.map((pos, i) => (
                <Clone key={i} object={scene} position={pos} scale={scale} />
            ))}
        </>
    )
}
