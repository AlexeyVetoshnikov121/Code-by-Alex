import useDimensions from "@/hooks/useDimensions"
import { useScroll, useTransform, motion, useSpring } from "framer-motion"
import { useEffect, useRef } from "react"

export default function Body(props: any) {
    const {
        children,
    } = props

    const container: any = useRef(null)
    const box: any = useRef(null)
    const path: any = useRef(null)

    const { width } = useDimensions()

    const { scrollYProgress } = useScroll({
        target: box,
        offset: ['start start', 'end end']
    })

    const top = useTransform(scrollYProgress, [0, 1], [0, -100])
    const height: any = useTransform(scrollYProgress, [0, 1], [0, 500])

    let initialPath = `
        M0 0
        Q${width / 2} ${500} ${width} 0
        L${width} 0
        L0 0
        Z
    `

    useEffect(() => { 
        height.on('change', (e: any) => {
            path.current.setAttribute('d', `
                M0 0
                Q${width / 2} ${500 - e} ${width} 0
                L${width} 0
                L0 0
                Z
            `)
        })
    })

    useEffect(() => {
        box.current = document.documentElement
    }, [])

    return (
        <motion.div 
            style={{
                top: top
            }}
            className="relative flex flex-col justify-center bg-white items-center z-1"
        >
            <div className="flex px-[24px] w-full max-w-[70%] gap-x-[80px] pt-[170px] pb-[80px]" ref={container}>
                <Titles ref={container} />
            </div>
            {children}
            <svg className="body-svg w-full h-[100px] translate-y-[100px] bg-white overflow-visible">
                <motion.path ref={path} d={initialPath} fill="white" className="translate-y-[100px]">

                </motion.path>
            </svg>
        </motion.div>
    )
}

const Titles = (props: any) => {
    const {
        ref
    } = props
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ['start end', 'end end']
    })

    const smooth = useSpring(scrollYProgress, {
        stiffness: 90,
        damping: 25
    })

    const arrayTransform = [
        useTransform(smooth, [0, 1], [100, 0]), 
        useTransform(smooth, [0.25, 1], [100, 0]), 
        useTransform(smooth, [0.5, 1], [100, 0])
    ]

    const textOpacity = useTransform(smooth, [0, 1], [0, 1])
 
    return (
        <div className="flex">
            <div className="text-[45px] w-[100%]">
                {[...Array(3)].map((_, i) => {
                    return (
                        <p className="overflow-hidden">
                            <motion.span
                                className="flex relative w-full"
                                style={{
                                    top: arrayTransform[i]
                                }}
                                >
                                Hello my friend! Welcome to my site 
                            </motion.span> 
                        </p>
                    )
                })}
            </div>
            <motion.p 
                    className="text-[18px] mt-[20px]"
                    style={{
                        opacity: textOpacity
                    }}
                >
                    Im not proffesional web-developer, but im understand how can build a high level site in theworld! )
                </motion.p>
        </div>
    )
}

