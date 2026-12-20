import { useEffect, useState } from "react";

export default function useDimensions() {
    const [dimension, setDimension] = useState({ width: 0, height: 0})

    const onResize = () => {
        const { innerHeight, innerWidth } = window

        setDimension({
            width: innerWidth,
            height: innerHeight
        })
    }

    useEffect(() => {
        window.addEventListener('resize', onResize)

        setDimension({
            width: window.innerWidth,
            height: window.innerHeight
        })

        return () => {
            window.removeEventListener('resize', onResize)
        }
    }, [])

    return dimension
}