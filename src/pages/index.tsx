import Header from "@/components/Header";
import Nav from "@/components/Nav";
import Body from "@/components/Body";
import Work from "@/components/Work";
import Hello from "@/pageTransitions/Hello";
import { useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Footer from "@/components/Footer";

export default function Home() {
  const arrowTrigger = useRef(null)
  const light = useRef(null)

    const { scrollYProgress } = useScroll({
        target: arrowTrigger,
        offset: ['start start', 'end start']
    })

  return (
    <div className="relative">
      <div ref={light} className="fixed w-screen h-screen z-99 top-0 left-0 pointer-events-none bg-black opacity-0"
        style={{ transitionDuration: "0.6s" }} 
      />

      <Header progress={scrollYProgress} ref={arrowTrigger}/>
      <div >
        <Body>
          <Work />
        </Body>
        <Footer/>
      </div>

      {/* universal elements */}
      <Nav reference={light}/>
      <Hello /> 
      {/* Hello это начальный переход */}
    </div>
  )
}
