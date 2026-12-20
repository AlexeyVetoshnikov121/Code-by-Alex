import { animate, AnimatePresence, motion, useAnimationControls, useMotionValue, useSpring, useTransform } from "framer-motion"
import { useEffect, useRef, useState } from "react"

export default function Magnetic(props: any) {
    const {
        children,
        pos = "static", //позиционирование, от него зависит нужно менять рефы или нет
        coord = { top: '', left: '', right: '', bottom: '' }, //статические координаты начала

        baseTransformCoord,
        maxWidth = false,

        onEnter = () => null,
        onLeave = () => null
    } = props

    const magnetic: any = useRef(null)
    
    const animX = useRef<any>(null)
    const animY = useRef<any>(null)

    const reqId = useRef<number>(0)

    const { x, y, x1, y1 } = baseTransformCoord

    useEffect(() => {
        const onMove = (e: any) => {

            const rect = magnetic.current.getBoundingClientRect() //тут нужно обновлять, чтобы положение элемента (большого)
            //было правильным относительно курсора, тк он уходит влево из за своих размеров.
            const centerX = (e.clientX - rect.left) - rect.width / 2
            const centerY = (e.clientY - rect.top) - rect.height / 2

            x.set(centerX)
            y.set(centerY)
        }

        const stopAll = () => {
            cancelAnimationFrame(reqId.current)
            animX.current?.stop()
            animY.current?.stop()
        }

        const onOver = (e: any) => {
            stopAll()

            const rect = magnetic.current.getBoundingClientRect()

            const centerX = (e.clientX - rect.left) - rect.width / 2
            const centerY = (e.clientY - rect.top) - rect.height / 2

            x.set(centerX)
            y.set(centerY)
        }
        const onLeave = () => {
           reqId.current = requestAnimationFrame(animateOut)
        }

        const animateOut: any = () => {

            if (Math.abs(x.get()) > 0.1 || Math.abs(y.get()) > 0.1) {
                animX.current = animate(x, 0, { type: 'spring', stiffness: 150, damping: 6, mass: 0.4 })
                animY.current = animate(y, 0, { type: 'spring', stiffness: 150, damping: 6, mass: 0.4 })
            } else {
                x.set(0)
                y.set(0)
            } 
        }
        
        magnetic.current.addEventListener('mousemove', onMove)
        magnetic.current.addEventListener('mouseover', onOver)
        magnetic.current.addEventListener('mouseleave', onLeave)
    }, [])

    const toCss = (value?: string | number) => {
        if (value === undefined) return undefined
        if (typeof value === 'string' && value.includes('%')) return value

        return Number(value)
    }

    return (
        <motion.div
            onMouseOver={() => onEnter()}
            onMouseLeave={() => onLeave()}
            className="relative z-100 flex justify-center items-center"
            ref={magnetic}
            style={{
                width: maxWidth ? '100%' : '',
                position: pos,
                right: toCss(coord.right),
                top: toCss(coord.top),
                bottom: toCss(coord.bottom),
                left: toCss(coord.left),
                x: x1, 
                y: y1,
            }}
            >
            {children}
        </motion.div>
    )
}