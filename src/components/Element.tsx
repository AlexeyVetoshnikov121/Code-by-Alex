import { motion, useAnimationControls } from "framer-motion"
import { useEffect, useRef } from "react"

export default function Element(props: any) {
    const {
        radius, //border-radius у круга
        transform, //перемещение при наведении круга синего
        active = false
    } = props

    const circle: any = useAnimationControls()
    const hovered: any = useRef(null)

    const onEnter = () => {
        if (active) return
        circle.set({ y: transform })
    
        hovered.current = true;
        circle.start({
            y: 0,
            transition: { type: 'spring', stiffness: 160, damping: 18, mass: 0.6 },
        });
    }
        
    const onLeave = async () => {
        if (active) return
        hovered.current = false;
        await circle.start({
            y: transform * -1,
            transition: { type: 'spring', stiffness: 160, damping: 18, mass: 0.6 },
        });

        if (!hovered.current) circle.set({ y: transform });
    }


    return (
        <div
            className="flex justify-center items-center w-full h-full"
            onMouseEnter={() => onEnter()}
            onMouseLeave={() => onLeave()}
        >
            <motion.span
                style={{
                    borderRadius: radius
                }}
                className="pointer-events-none flex min-w-[120%] min-h-[120%] bg-[#334BD3]"
                animate={circle}
                initial={{ y: transform }}
            />
        </div>
    )
}