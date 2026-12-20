import { anim } from "@/components/anim"
import useDimensions from "@/hooks/useDimensions"
import { ScrollContext } from "@/pages/_app"
import { AnimatePresence, motion } from "framer-motion"
import { useContext, useEffect, useState } from "react"

const pageTitles = [
    'Hello',
    'Bonjour',
    'Hola',
    "Nǐ hǎo",
    "Здоров",
    "Hallo",
    "Ciao",
    "Cześć",
    "Ahoj",
    "Konnichiwa"
]

export default function Hello() {
    const [activeIndex, setActiveIndex] = useState(0)
    const { width, height } = useDimensions()
    const scroll: any = useContext(ScrollContext)

    let delay = 130
    let delayOne = 500

    const opacity = {
        initial: {
            opacity: 0,
        },
        enter: {
            opacity: 1,
            transiton: {
                duration: 0.3,
            }
        },
        exit: {
            opacity: 0
        }
    }

    useEffect(() => {
        pageTitles.forEach((title, i) => {
            setTimeout(() => {
                if (i == 1) {
                    setActiveIndex(-1)
                    setTimeout(() => {
                        setActiveIndex(i)
                    }, i * delayOne)
                    delayOne = 0
                } else {
                    setActiveIndex(i)
                }
               
            }, (i * delay) + delayOne)
        })

    }, [])

    useEffect(() => {
        if (!scroll) return

        if (activeIndex === pageTitles.length - 1) {
            setTimeout(() => {
                scroll.start()
            }, 1300)
        }
            
        else if (activeIndex !== pageTitles.length - 1) scroll.stop()
    })

    const top = {
        initial: {
            top: 0
        },
        enter: (i: number) => {
            return {
                top: height * -1,
                transition: {
                    duration: 0.9,
                    delay: i * 0.05,
                    ease: [0.65, 0, 0.35, 1]
                }
            }
        },
    }

    const topSvg = {
        initial: {
            top: 200
        },
        enter: (i: number) => {
            return {
                top: height * -1,
                transition: {
                    duration: 0.8,
                    delay: i * 0.05,
                    ease: [0.65, 0, 0.35, 1]
                }
            }
        },
    }

    const initialPath = `
        M0 ${height - 200}
        Q${width / 2} ${height} ${width} ${height - 200}
        L${width} 0
        L0 0 
        Z
    `
    const targetPath = `
        M0 ${height}
        Q${width / 2} ${height} ${width} ${height}
        L${width} 0
        L0 0 
        Z
    `

    const path = {
        initial: {
            d: initialPath,
            transition: {
                ease: [0.65, 0, 0.35, 1]
            }
        },
        enter: {
            d: initialPath,
            transition: {
                duration: 2.1,
                ease: [0.65, 0, 0.35, 1]
            }
        },
    }

    return (
        <div>
            <motion.div 
                className="flex justify-center items-center fixed top-0 left-0 bg-[#141517] w-screen h-screen z-2"
                {...anim(top, 41)}
            >
                {pageTitles.map((title, i) => {
                    return (
                        <AnimatePresence mode="wait">
                            {activeIndex == i ? 
                            <motion.p 
                                key={i} 
                                className="absolute flex flex-row-reverse items-center gap-x-[12px] text-white text-[62px]"
                                {...activeIndex == 0 ? anim(opacity, i) : ""}
                                style={{
                                    opacity: activeIndex == i ? 1 : 0
                                }}
                            >
                                {title}
                                <span className="point" 
                                    style={{ 
                                        scale: 1,
                                        width: 10, 
                                        height: 10 
                                    }}
                                >
                                    
                                </span>
                            </motion.p>
                            : null}
                        </AnimatePresence>
                    )
                })}
            </motion.div>
                <motion.svg className="fixed top-[200px] left-0 w-screen h-screen z-1"
                        {...anim(topSvg, 43)}
                    >
                    <AnimatePresence mode="wait">
                        <motion.path fill="#141517" {...anim(path)} />
                    </AnimatePresence>
            
                </motion.svg>
        
        </div>
    )
}