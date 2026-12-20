import useDimensions from "@/hooks/useDimensions"
import { useScroll, useTransform, motion, useAnimationControls } from "framer-motion"
import Image from "next/image"
import { useEffect, useRef } from "react"
import MagneticItem from "./Magnetic/MagneticItem"
import Magnetic from "./Magnetic/Magnetic"
import Element from "./Element"
import Link from "next/link"

const socials = [
    'Awwards',
    'Instagram',
    'Facebook',
    'Twitter'
]

export default function Footer() {
    const container: any = useRef(null)
    const { scrollYProgress } = useScroll({
        target: container,
        offset: ['start end', 'start start']
    })

    return (
        <div ref={container} className="h-screen w-screen">
            <SVG progress={scrollYProgress}/>
        </div>
    )
}

const SVG = (props: any) => {

    const time: any = useRef(null)
    const bubble: any = useRef(null)

    const { scrollYProgress } = useScroll({
        target: bubble,
        offset: ['start end', 'start start']
    })

    const left = useTransform(scrollYProgress, [0, 1], [800, 900]) //здесь движение в право bubble button
    const rotate = useTransform(scrollYProgress, [0, 1], [30, 0]) //тут ротейт стрелки
    const y = useTransform(scrollYProgress, [0, 1], [-300, 0]) //тут изменение положения футера при скролле

    useEffect(() => {
        const updateTime = () => {
            const date = new Date()
            time.current.textContent = date.toLocaleTimeString('ru-RU')
        }

        updateTime()
        setInterval(updateTime, 1000)
    }, []) //обновление времени

    return (
        <motion.div className="flex flex-col pt-[200px] h-screen w-screen bg-[#1C1D20]" style={{ y: y }} ref={bubble}>
            <div className="relative flex justify-center">
                <div className="flex flex-col w-[60%]">
                        <div className="flex gap-x-[40px] border-b-[1px] pb-[100px] border-[#545557]">
                            <Image
                                className="w-[100px] h-[100px] rounded-[50%] mt-[10px]"
                                alt=""
                                src="/images/footer-denis.jpg"
                                width={100}
                                height={100}
                            />
                            <p className="text-white text-[120px] leading-[1]">
                                Let’s work<br/>
                                <span className="flex translate-x-[-140px]">together</span>
                            </p>
                        </div>
                        
                        <div className="flex gap-x-[20px]">
                            <div className="text-white text-[18px] w-[25%]">
                                <MagneticItem
                                    delays={{ delayOne: 0.08, delayTwo: 0.05 }}
                                    coordInner={{ top: "35%" }}
                                    coord={{ top: 100 }}
                                    posInner="absolute"
                                    pos="relative"
                                    content={
                                        <span>
                                            alexveto2728@gmail.com
                                        </span>
                                    }
                                >
                                    <div className="flex justify-center items-center w-full h-[80px] border-[1px] 
                                        border-[#545557] rounded-[40px] overflow-hidden"
                                    >
                                        <Element transform={100} radius={'40%'}/>
                                    </div>
                                </MagneticItem>
                            </div>
                            <div className="text-white text-[18px] w-[20%]">
                                <MagneticItem
                                    delays={{ delayOne: 0.08, delayTwo: 0.05 }}
                                    coordInner={{ top: "35%" }}
                                    coord={{ top: 100 }}
                                    posInner="absolute"
                                    pos="relative"
                                    content={
                                        <span>
                                            +7 982 208 42 58
                                        </span>
                                    }
                                >
                                    <div className="flex justify-center items-center w-full h-[80px] border-[1px] 
                                        border-[#545557] rounded-[40px] overflow-hidden"
                                    >
                                        <Element transform={100} radius={'40%'}/>
                                    </div>
                                </MagneticItem>
                            </div>
                        </div>
                        
                        <motion.div className="absolute top-[230px]" style={{ x: left }}>
                            <MagneticItem
                                delays={{ delayOne: 0.2, delayTwo: 0.1 }}
                                posInner="absolute"
                                coordInner={{ bottom: "42%" }}
                                content={
                                    <span className="text-white text-[18px]">
                                        Get in Touch
                                    </span>
                                }
                            >
                                <div className="w-[200px] h-[200px] rounded-[50%] bg-[#455CE9] overflow-hidden">
                                    <Element transform={220} radius={'50%'} />
                                </div>
                            </MagneticItem>
                        </motion.div>

                        <motion.div 
                            className="absolute top-[100px] right-[300px] rotate-[90deg] text-white text-[44px]"
                            style={{
                                rotate: rotate
                            }}
                        > 
                            <motion.svg  
                                width="104" height="44" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" 
                                stroke-linecap="round" stroke-linejoin="round" 
                            >
                                <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                                <path d="M7 7l10 10" />
                                <path d="M17 8l0 9l-9 0" />
                            </motion.svg>  
                        </motion.div>
                </div>
            </div>
            <div className="flex justify-between px-[50px] mt-[13%]">
                    <nav className="flex items-center gap-x-[60px] text-white mt-[-20px]">
                        <ul className="flex flex-col gap-y-[18px]">
                            <p className="bold text-[#999D9E] uppercase text-[12px]">Version</p>
                            <h1 className="flex items-center justify-center">
                                2026 
                                <span className="px-[3px] translate-y-[3px]">©</span> 
                                Edition
                            </h1>
                        </ul>
                        <ul className="relative flex flex-col gap-y-[18px]">
                            <p className="bold text-[#999D9E] uppercase text-[12px] ">Local time</p>
                            <p ref={time}></p>
                        </ul>
                    </nav>
                    <div >
                        <p className="bold text-[#999D9E] uppercase text-[12px]">Socials</p>
                        <div className="flex gap-x-[28px] max-w-[50%] mb-[10px]">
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
            
        </motion.div> 
       
    )
}