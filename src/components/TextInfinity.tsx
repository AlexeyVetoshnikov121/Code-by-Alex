import { useAnimationFrame, useMotionValue, motion } from "framer-motion"
import { useEffect, useRef } from "react"

export default function TextInfinity() {
    const track = useRef<HTMLDivElement>(null)
    const x = useMotionValue(0)

    let SPEED = 220

    const lastY = useRef(0);
    const direction = useRef(-1); 

    useEffect(() => {
        lastY.current = window.scrollY;   // начальное значение

        const onScroll = () => {
            const delta = window.scrollY - lastY.current;

            if (delta !== 0) direction.current = Math.sign(delta);

            lastY.current = window.scrollY; 
        };

    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
    }, []);


    useAnimationFrame((_, delta) => {
      const el = track.current
      if (!el) return

      const period = el.scrollWidth / 3
    
      const moved = ((x.get() * direction.current) + (SPEED * delta) / 1000) % period
      
      if (direction.current === 1) {
        x.set(moved - period)
      } else {
        x.set(-moved)
      }
      
    })

    return (
        <motion.div ref={track} className="mt-[-600px] pb-[100px] relative text-[250px] text-white text-nowrap will-change-transform"
            style={{
                x
            }}
        >
            <span className="pr-[50px]" >Alex Vetoshnikov -</span>
            <span className="pr-[50px]">Alex Vetoshnikov -</span>
            <span className="pr-[50px]">Alex Vetoshnikov -</span>
        </motion.div>
    )
}