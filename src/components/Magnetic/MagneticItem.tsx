import { useTransform, motion, useAnimationControls } from "framer-motion"
import Magnetic from "./Magnetic"
import Transform from "@/hooks/Transform"
import { useRef } from "react"

export default function MagneticItem(props: any) {
    const {
        children,
        delays = { delayOne: 1, delayTwo: 1 },
        pos = "static",
        posInner = "static",
        coord = { top: '', left: '', right: '', bottom: '' },
        coordInner = { top: '', left: '', right: '', bottom: '' },
        content = '', //тут внутренний элемент

        maxWidth = false
    } = props

    const { x, y, springX, springY } = Transform()
    const { delayOne, delayTwo } = delays
    
    const x1 = useTransform(springX, (x: any) => x * delayOne)
    const y1 = useTransform(springY, (y: any) => y * delayOne)

    const innerX = useTransform(springX, (x: any) => x * delayTwo)
    const innerY = useTransform(springY, (y: any) => y * delayTwo)

    const toCss = (value?: string | number) => {
        if (value === undefined) return undefined
        if (typeof value === 'string' && value.includes('%')) return value
        return Number(value)
    }

    return (
        <Magnetic
            baseTransformCoord={{ x, y, x1, y1 }}
            pos={pos}
            coord={coord}
            delays={delays}
        >
            {children}
            {content !== '' ?
            <motion.div
                style={{
                    width: maxWidth ? '100%' : '',
                    zIndex: 100,
                    pointerEvents: "none",
                    position: posInner,
                    top: toCss(coordInner.top),
                    left: toCss(coordInner.left),
                    right: toCss(coordInner.right),
                    bottom: toCss(coordInner.bottom),
                    x: innerX,
                    y: innerY
                }}
            >
                {content}
            </motion.div> : null
        }
    </Magnetic>
    )
}