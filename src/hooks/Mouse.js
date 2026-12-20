import { useMotionValue, useSpring } from "framer-motion"
import { useEffect, useState } from "react"

export default function Mouse() {
    const x2 = useMotionValue(0)
    const y2 = useMotionValue(0)

    useEffect(() => {
        const onMove = (e) => {
            const { clientX, clientY } = e

            x2.set(clientX)
            y2.set(clientY)
        }
        window.addEventListener('mousemove', onMove)

        return () => {
            window.removeEventListener('mousemove', onMove)
        }
    }, [])

    return {
        x2,
        y2,
    }
}