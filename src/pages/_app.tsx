import "@/styles/main.scss";
import LocomotiveScroll from "locomotive-scroll";
import type { AppProps } from "next/app";
import { createContext, useEffect, useRef, useState } from "react";

export const ScrollContext = createContext<React.RefObject<LocomotiveScroll | null> | null>(null)

export default function App({ Component, pageProps }: AppProps) {
  const [scroll, setScroll]: any = useState<LocomotiveScroll | null>(null)

  useEffect(() => {
        let locomotiveScroll: LocomotiveScroll | null = null;
        (
          async () => {
            const LocomotiveScroll = (await import('locomotive-scroll')).default
            locomotiveScroll = new LocomotiveScroll()
            setScroll(locomotiveScroll)
          }
        )()

        return () => {
          locomotiveScroll?.destroy();
          setScroll(null);
        }
  }, [])

  return (
    <ScrollContext.Provider value={scroll}>
      <Component {...pageProps} />
    </ScrollContext.Provider>
  )
  
}
