import { useThree, useFrame } from '@react-three/fiber'
import { useRef, useEffect } from 'react'

// Helper to lerp arrays
function lerpArray(a, b, t) {
    return a.map((v, i) => v + (b[i] - v) * t)
}

export function CameraMove({ view, controlsRef, animate = true, duration = 1 }) {
    const { camera } = useThree()
    const animRef = useRef({
        fromPos: [...camera.position.toArray()],
        toPos: [...view.position],
        fromTarget: controlsRef.current ? [...controlsRef.current.target.toArray()] : [0, 0, 0],
        toTarget: [...view.target],
        time: 0,
        running: false,
    })

    useEffect(() => {
        if (!controlsRef.current) return
        if (!animate) {
            camera.position.set(...view.position)
            controlsRef.current.target.set(...view.target)
            controlsRef.current.update()
            return
        }
        // Start animation
        animRef.current = {
            fromPos: [...camera.position.toArray()],
            toPos: [...view.position],
            fromTarget: controlsRef.current ? [...controlsRef.current.target.toArray()] : [0, 0, 0],
            toTarget: [...view.target],
            time: 0,
            running: true,
        }
    }, [view])

    useFrame((_, delta) => {
        if (!controlsRef.current) return
        if (!animRef.current.running) return
        animRef.current.time += delta
        let t = Math.min(animRef.current.time / duration, 1)
        // Ease in-out
        t = t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t
        const pos = lerpArray(animRef.current.fromPos, animRef.current.toPos, t)
        const target = lerpArray(animRef.current.fromTarget, animRef.current.toTarget, t)
        camera.position.set(...pos)
        controlsRef.current.target.set(...target)
        controlsRef.current.update()
        if (animRef.current.time >= duration) {
            animRef.current.running = false
        }
    })

    return null
}
