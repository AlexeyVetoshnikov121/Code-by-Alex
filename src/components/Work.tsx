import { useEffect, useRef, useState } from "react";
import { motion, useTransform, useScroll, AnimatePresence, useSpring, hover } from "framer-motion"
import Mouse from "@/hooks/Mouse";
import { anim } from "./anim";
import Image from "next/image";
import MagneticItem from "./Magnetic/MagneticItem";
import Element from "./Element";

const works = [
    {
        work: "TWICE",
        info: "Interactive information"
    },
    {
        work: "The DAMAI",
        info: "Interactive information"
    },
    {
        work: "Fabric tm",
        info: "Interactive information"
    },
    {
        work: "Sweeming",
        info: "Interactive information"
    }
]

export default function Work() {
    const container: any = useRef(null)

    const [index, setIndex] = useState(-1)
    const [hoverBlock, setHoverBlock] = useState(false)

    const { scrollYProgress } = useScroll({
        target: container,
        offset: ['start start', 'end end']
    })

    const { x2, y2 } = Mouse()

    useEffect(() => {
        container.current = document.documentElement
    }, [])

    const top = useTransform(scrollYProgress, [0, 1], [0, -180])

    const scale = {
        initial: {
            scale: 0
        },
        enter: {
            scale: 1,
            transition: {
                duration: 0.5,
                ease: [0.65, 0, 0.35, 1]
            }
        },
        exit: {
            scale: 0,
            transition: {
                duration: 0.5,
                ease: [0.65, 0, 0.35, 1]
            }
        }
    }

    //отдельное окно и курсор у отдельного компонента
    const windowSpringX = useSpring(x2, { stiffness: 200, damping: 24 })
    const windowSpringY = useSpring(y2, { stiffness: 200, damping: 24 })

    const mouseSpringX = useSpring(x2, { stiffness: 300, damping: 22, mass: 0.3 })
    const mouseSpringY = useSpring(y2, { stiffness: 300, damping: 22, mass: 0.3 })

    const textSpringX = useSpring(x2, { stiffness: 250, damping: 15, mass: 0.3 })
    const textSpringY = useSpring(y2, { stiffness: 250, damping: 15, mass: 0.3 })

    return (
        <div className="w-[80%]">
            <motion.div style={{ y: top }} className="relative">
                <MagneticItem
                    delays={{ delayOne: 0.15, delayTwo: 0.18 }}
                    pos="absolute" 
                    posInner="absolute"
                    coord={{ right: 300, top: -100 }}
                    coordInner={{ top: '45%' }}
                    content={
                        <motion.span className="z-1 text-white text-[18px]"
                        >
                            About me
                        </motion.span>
                    }
                >
                    <motion.div className="cursor-pointer w-[220px] h-[220px] bg-[#1C1D20] rounded-[50%] overflow-hidden"
                    >
                        <Element transform={240} radius={'50%'} />
                    </motion.div>   
                </MagneticItem>
            </motion.div>
            
            <div className="flex justify-center pt-[50px]">
                <div className="flex w-full justify-center items-center flex-col">
                    <p className="relative w-[100%] text-[#999d9e] uppercase 
                        text-[12px] pl-[100px] pb-[40px]"
                    >
                        Recent work
                    </p>
                    <div className="flex flex-col w-[100%]"
                        onMouseOver={() => setHoverBlock(true)}
                        onMouseLeave={() => setHoverBlock(false)}
                    >
                        {works.map(({ work, info }, i) => {
                            return (
                                <div className="block w-[100%] flex justify-between items-center 
                                    border-t-[1px] border-gray-200 py-[40px] px-[160px]"
                                    onMouseOver={() => setIndex(i)}
                                    onMouseLeave={() => setIndex(-1)}
                                >
                                    <p className="text text-[100px]">{work}</p>
                                    <p className="text text-[18px]">{info}</p>
                                </div>
                            )
                        })}
                    </div>
                </div>
            </div>
            
            <AnimatePresence mode="wait">
                {hoverBlock ? 
                    <motion.div 
                        className="fixed top-0 left-0 w-[400px] h-[350px] bg-black pointer-events-none overflow-y-hidden"
                        {...anim(scale)}
                        style={{
                            left: -200,
                            top: -175,
                            x: windowSpringX, 
                            y: windowSpringY
                        }}
                    >
                        <motion.div className="h-[100%] p-[24px]"
                            style={{
                                y: index * 326 * -1,
                                transitionDuration: "0.5s",
                                transitionTimingFunction: "ease"
                            }}
                        >
                            {[...Array(4)].map((_, i) => {
                                return (
                                    <div key={i} className="flex justify-center text-white text-[32px] items-center w-[100%] h-[100%] mb-[24px]"
                                    >
                                        <Image 
                                            alt=""
                                            src={`/images/${i + 1}.webp`}
                                            width={1000}
                                            height={1000}
                                        />
                                    </div>
                                )
                            })}
                        </motion.div>
                    </motion.div> 
                : null}                      
            </AnimatePresence>  

            {/* тут курсор только для этого элемента */}
            <AnimatePresence mode="wait">
                {hoverBlock ? 
                    <div>
                        <motion.div
                            className="flex justify-center items-center fixed top-0 left-0 z-1 w-[80px] h-[80px] bg-[#334BD3] rounded-[50%] pointer-events-none"
                            {...anim(scale)}
                            style={{
                                left: -40,
                                top: -40,
                                x: mouseSpringX,
                                y: mouseSpringY
                            }}
                        />
                        <motion.span className="z-1 fixed top-0 left-0 text-white pointer-events-none"
                            {...anim(scale)}
                            style={{
                                left: -17,
                                top: -10,
                                x: textSpringX,
                                y: textSpringY
                            }} 
                        >
                            View
                        </motion.span>
                    </div> 
                : null}
            </AnimatePresence>
        </div>
    )
}