import { useThree } from '@react-three/fiber'
import { useEffect } from 'react'

export function CameraMove({ view, controlsRef }) {
    const { camera } = useThree()

    useEffect(() => {
        if (!controlsRef.current) return

        camera.position.set(...view.position)

        controlsRef.current.target.set(...view.target)
        controlsRef.current.update()
    }, [view])

    return null
}
