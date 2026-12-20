import { useTransform, motion, useMotionValue, useSpring, AnimatePresence, useAnimationControls } from "framer-motion"
import { useContext, useEffect, useRef, useState } from "react"
import Magnetic from "./Magnetic/Magnetic"
import Transform from "../hooks/Transform"
import { anim } from "./anim"
import useDimensions from "@/hooks/useDimensions"
import Link from "next/link"
import MagneticItem from "./Magnetic/MagneticItem"
import { ScrollContext } from "@/pages/_app"
import Element from "./Element"

const titles = [
    'Home',
    'Work',
    'About',
    'Contact'
]

const socials = [
    'Awwards',
    'Instagram',
    'Facebook',
    'Twitter'
]


export default function Nav(props: any) {
    const {
        reference
    } = props

    const [scale, setScale] = useState(false)
    const [activeBar, setActiveBar] = useState(false)
    const [focusLink, setFocusLink] = useState(true)

    const menu: any = useRef(null)

    const scroll: any = useContext(ScrollContext)

    const { width, height } = useDimensions()

    const { springX, springY } = Transform() //тут получение координат движения, пока все 0

    //тут линии для бургера
    const innerX = useTransform(springX, (x: any) => x * 0.5)
    const innerY = useTransform(springY, (y: any) => y * 0.5)

    useEffect(() => { //остановка скролла при открытии бургер кнопки
        if (!scroll) return

        if (activeBar) {
            scroll.stop()
            reference.current.style.opacity = 0.3
        } else {
            scroll.start()
            reference.current.style.opacity = 0
        }
    }, [activeBar])

    useEffect(() => {
        const onScroll = (e: any) => {
            const { scrollY } = window
            
            if (scrollY >= 300) {
                setScale(true)
                menu.current.style.zIndex = 100
            }
            if (scrollY < 300) {
                setActiveBar(false)
                setScale(false)
                setTimeout(() => {
                    menu.current.style.zIndex = 0
                }, 400)
            }
        }

        window.addEventListener('scroll', onScroll)
        return () => {
            window.removeEventListener('scroll', onScroll)
        }
    }, [])

    const nav = {
        initial: {
            right: '-30%'
        },
        enter: {
            right: activeBar ? 0 : '-30%',
            transition: {
                duration: 0.8,
                 ease: [0.65, 0, 0.35, 1]
            }
        },
        exit: {
            right: activeBar ? '-30%' : 0,
            transition: {
                duration: 0.7,
                 ease: [0.65, 0, 0.35, 1]
            }
        }
    }

    const svg = {
        initial: {
            right: '-30%'
        },
        enter: {
            right: '2%',
            transition: {
                duration: 0.7,
                ease: [0.65, 0, 0.35, 1]
            }
        },
        exit: {
            right: '-30%',
            transition: {
                duration: 0.9,
                ease: [0.65, 0, 0.35, 1]
            }
        }
    }

    const initialPath = `
        M 200 0 
        Q 0 ${height / 2} 200 ${height} 
        L ${width} ${height}
        L ${width} 0
        L 0 0
        Z
    `

    const targetPath = 
        `   M 0 0 
            Q 0 ${height / 2} 0 ${height} 
            L ${width} ${height}
            L ${width} 0
            L 0 0
            Z
        `

    const paths = {
        initial: {
            d: initialPath,
            transition: {
                duration: 0.6,
                ease: [0.65, 0, 0.35, 1]
            }
        },
        enter: {
            d: targetPath,
            transition: {
                delay: 0.2,
                duration: 0.6,
                 ease: [0.65, 0, 0.35, 1]
            }
        },
        exit: {
            d: initialPath,
            transition: {
                duration: 1,
                 ease: [0.65, 0, 0.35, 1]
            }
        }
    }

    const transformText = {
        initial: {
            right: -300
        },
        enter: (i: number) => {
            return {
                right: 0,
                transition: {
                    delay: i * 0.08,
                    duration: 0.6,
                    ease: [0.65, 0, 0.35, 1]
                }
            }  
        },
        exit: (i: number) => {
            return {
                right: -300,
                transition: {
                    delay: i * 0.08,
                    duration: 1,
                    ease: [0.65, 0, 0.35, 1]
                }
            }  
            
        }
    }
    
    return (
        <div ref={menu} className="fixed"> 
            <MagneticItem 
                delays={{ delayOne: 0.2, delayTwo: 0.2 }}
                pos="fixed"
                posInner="absolute" 
                coord={{ right: 30, top: 30 }}
                coordInner={{ top: '35%' }}
                content={
                    <motion.div 
                        className="pointer-events-none h-[30px] w-[30px]"
                            style={{
                                x: innerX,
                                y: innerY,
                            }}
                        >
                            <div
                                className="w-[100%] h-[100%]"
                                style={{
                                    scale: scale ? 1 : 0,
                                    transitionDuration: "0.3s"
                                }}
                            >
                                <motion.span className="flex translate-y-[10px] w-[100%] h-[1px] bg-white" 
                                    style={{
                                        rotate: activeBar ? '45deg' : '0deg',
                                        y: activeBar ? 4 : 0,
                                        transitionDuration: "0.3s"
                                    }}
                                />
                                <motion.span className="flex translate-y-[18px] w-[100%] h-[1px] bg-white" 
                                    style={{
                                        rotate: activeBar ? '-45deg' : '0deg',
                                        y: activeBar ? -5 : 0,
                                        transitionDuration: "0.3s"
                                    }}
                                />
                            </div>
                    </motion.div>  
                }
            >
                <div className="cursor-pointer w-[100px] h-[100px] bg-[#1C1D20] border-[1px] border-gray-500 
                    rounded-[50%] overflow-hidden"
                    onClick={() => setActiveBar(!activeBar)}
                    style={{
                        scale: scale ? 1 : 0,
                        transitionDuration: "0.3s",
                        transitionTimingFunction: "ease-in-out"
                    }}
                >   
                    <Element transform={120} radius={'50%'} active={activeBar}/>
                </div>
            </MagneticItem>

            <AnimatePresence mode="wait">
                {activeBar ? 
                    <motion.div
                        className="fixed top-0 right-0 bg-[#1C1D20] z-1 w-[25%] h-[100%]"
                        {...anim(nav)}
                        
                    >  
                        <div className="flex flex-col pt-[150px] pb-[100px] h-[100%]">
                            <p className="flex text-[#999D9E] text-[12px] font-bold! uppercase border-b-[1px] 
                                w-[70%] pb-[20px] border-[#545557]"
                            >
                                Navigation
                            </p>
                            <div className="flex flex-col items-start pt-[60px]"
                                onMouseOver={(e) => setFocusLink(false)}
                                onMouseLeave={(e) => setFocusLink(true)}
                            >
                                {titles.map((title, i) => {
                                    return (
                                        <motion.div 
                                            {...anim(transformText, i)}
                                            className="relative nav-link relative text-[72px] text-white leading-[1.3]"
                                        >
                                            <MagneticItem
                                                posInner="absolute"
                                                delays={{ delayOne: 0.15, delayTwo: 0.08 }}
                                                coordInner={{ left: -30, top: '45%'}}
                                                content={
                                                    <span 
                                                        className="point" 
                                                        style={{
                                                            width: 10,
                                                            height: 10,
                                                            scale: i === 0 && focusLink ? 1 : 0,
                                                        }}
                                                    />
                                                }
                                            >
                                                <Link
                                                    href={`/${title}`}
                                                >
                                                    {title}
                                                </Link>
                                            </MagneticItem>
                                        </motion.div>
                                    )
                                })}
                            </div>
                            <div className="flex flex-col gap-y-[10px] mt-auto">
                                <h1 className="text-[#999D9E] uppercase text-[12px]">Socials</h1>
                                <div className="flex gap-x-[28px] max-w-[50%]">
                                    {socials.map((social, i) => {
                                        return (
                                            <MagneticItem
                                                pos="relative"
                                                delays={{ delayOne: 0.2, delayTwo: -0.1 }}
                                                posInner="absolute"
                                                coordInner={{ bottom: 5 }}
                                                maxWidth={true}
                                                content={
                                                    <div className="flex justify-center">
                                                        <motion.span 
                                                            className="line w-[0%]" 
                                                        />
                                                    </div>         
                                                }
                                            >
                                                <Link
                                                    className="box-line flex justify-center items-center h-[50px] text-[16px] text-bold text-white cursor-pointer"
                                                    href={`/${social}`}
                                                >
                                                    {social}
                                                </Link>
                                            </MagneticItem>
                                        )
                                    })}
                                </div>
                            </div>
                        </div>
                    </motion.div> : null}
            </AnimatePresence>
          
            <AnimatePresence mode="wait">
                {width !== 0 && activeBar ? 
                    <motion.svg
                        className="fixed top-0 right-[2%] w-[30%] h-[100%] fill-[#1C1D20]"
                        {...anim(svg)}
                    >   
                        <motion.path  
                            {...anim(paths)}
                        >
                        </motion.path> 
                    
                    </motion.svg>
                : null}      
            </AnimatePresence>
        </div>
    )
}

//#334BD3