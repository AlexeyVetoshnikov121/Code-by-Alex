import Image from "next/image"
import Link from "next/link"
import { hover, motion, useScroll, useTransform } from "framer-motion"
import TextInfinity from "@/components/TextInfinity"
import { useEffect, useRef, useState } from "react"
import Magnetic from "@/components/Magnetic/Magnetic"
import { anim } from "@/components/anim"
import Transform from "@/hooks/Transform"
import MagneticItem from "./Magnetic/MagneticItem"

const titles = [
    'Work',
    'About',
    'Contact'
]


export default function Header(props: any) {
    const {
        ref,
        progress
    } = props
    const [hover, setHover] = useState(false)

    const rotateX = useTransform(progress, [0, 1], [0, 40])

    const { x, y, springX, springY } = Transform()

    //заголовки
    const x1 = useTransform(springX, (x: any) => x * 0.3)
    const y1 = useTransform(springY, (y: any) => y * 0.3)

    const translate = {
        enter: {
        x: hover ? -70 : 0,
        transition: {
            duration: 0.5,
            ease: [0.65, 0, 0.35, 1]
        }
        }
    }

    const width = {
        enter: {
        width: hover ? 150 : 110,
        transition: {
            duration: 0.5
        }
        }
    }

    return (
        <div ref={ref} className="relative z-1">
            <div className="absolute z-1 flex items-center w-full justify-between px-[44px] py-[24px] text-[18px] text-white ">
                <Magnetic
                    baseTransformCoord={{ x, y, x1, y1 }}
                >
                    <motion.div 
                        {...anim(width, 0)}
                        className="w-[110px] text-nowrap overflow-hidden"
                        onMouseOver={() => setHover(true)} 
                        onMouseLeave={() => setHover(false)} 
                    >
                        <Link href="/" >
                            <motion.span
                                className="header-link flex"
                                {...anim(translate, 0)}
                            >
                                Code by Alex Vetoshnikov
                            </motion.span>
                        </Link>
                    </motion.div>
                </Magnetic>
                <div className="flex gap-x-[44px]">
                    {titles.map((title, i) => {
                        return (
                            <div key={i} className="title">
                                <MagneticItem 
                                    posInner="absolute"
                                    coordInner={{ left: '45%', bottom: -5 }}
                                    delays={{ delayOne: 0.3, delayTwo: -0.1 }}
                                    content={
                                        <span
                                            className="point"
                                            style={{
                                                transitionDuration: "0.3s",
                                            }}
                                        />  
                                    }
                                >
                                    <Link
                                        href={`/${title.toLowerCase()}`}
                                        className="header-link flex items-center h-[60px] px-[14px]"
                                    >
                                        {title}
                                    </Link>
                                </MagneticItem>
                            </div> 
                        )
                    })}
                </div>
            </div>
            <div className="flex justify-center w-full bg-[#999D9E] translate-y-[-80px]">  
                <Image 
                    className="object-cover w-[60%] h-full "
                    alt=""
                    src="/images/Dennis.jpg"
                    width={40000}
                    height={2000}
                />
            </div>
            <div 
                className="absolute top-0 right-0 translate-y-[450px] translate-x-[-150px] text-white text-[44px]"
            > 
                <motion.svg  
                    width="104" height="44" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" 
                    stroke-linecap="round" stroke-linejoin="round"
                    className="translate-y-[-150px] "
                    style={{
                        rotate: rotateX
                    }}
                >
                    <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                    <path d="M7 7l10 10" />
                    <path d="M17 8l0 9l-9 0" />
                </motion.svg>  
                <p>
                    Freelance<br/>
                    Designer & Developer
                </p>
            </div>

            <div className="flex absolute items-center top-[45%] left-0 w-[260px] text-white text-[18px] 
                    leading-[1.2] bg-[#1C1D20] p-[18px] pl-[50px] rounded-br-[60px] rounded-tr-[60px]"
                >
                <p>
                Located<br/>
                in the<br/> 
                Russia
                </p>
                <div className="absolute right-[20px] flex w-[70px] h-[70px] bg-[#999D9E] rounded-[50%] p-[12px] overflow-hidden"
                >       
                <svg className="globe-float overflow-hidden" viewBox="0 2.3 23 20" fill="none" stroke="currentColor" stroke-width="1" >
                    <circle className="z-1" cx="12" cy="12" r="10"/>

                    <line x1="3" y1="7" x2="21" y2="7"/>

                    <line x1="2" y1="12" x2="22" y2="12"/>
                    <line x1="3" y1="17" x2="21" y2="17"/>

                    <path className="m" d="M12 2A10 10 0 0 1 12 22" stroke-width="2"/>
                    <path className="m m2" d="M12 2A10 10 0 0 1 12 22" stroke-width="2" />
                    <path className="m m3" d="M12 2A10 10 0 0 1 12 22" stroke-width="2" />
                </svg>
                </div>
            </div>
            <TextInfinity/>
        </div>
    )
}
