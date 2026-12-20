import { useMotionValue, useSpring } from "framer-motion"


export default function Transform() {
    const x = useMotionValue(0)
    const y = useMotionValue(0)
    
    const springX = useSpring(x, { stiffness: 150, damping: 10.5, mass: 0.4 })
    const springY = useSpring(y, { stiffness: 150, damping: 10.5, mass: 0.4 })

    return {
        x,
        y,  
        springX,
        springY
    }
}