"use client"
import React, { useEffect, useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

export default function Hero() {
    const ref = useRef<HTMLDivElement>(null)
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start start", "end start"]
    })

    const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"])
    const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0])

    return (
        <section ref={ref} className="relative w-full h-screen overflow-hidden flex flex-col justify-center items-center">
            {/* Background Video Layer */}
            <motion.div 
                style={{ y, opacity }}
                className="absolute inset-0 z-[-1]"
            >
                {/* Fallback to dark color if video fails, but use a cinematic stock video */}
                <video 
                    autoPlay 
                    loop 
                    muted 
                    playsInline
                    className="w-full h-full object-cover opacity-30 grayscale contrast-125 mix-blend-luminosity"
                    src="https://assets.mixkit.co/videos/preview/mixkit-rain-falling-on-the-asphalt-in-slow-motion-23963-large.mp4"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-noir-black via-transparent to-noir-black"></div>
            </motion.div>

            {/* Content */}
            <div className="relative z-10 flex flex-col items-center text-center px-4 max-w-5xl mx-auto mix-blend-difference">
                <motion.p 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
                    className="font-mono text-noir-accent tracking-[0.4em] uppercase text-xs md:text-sm mb-6 flex items-center gap-4"
                >
                    <span className="w-8 h-[1px] bg-noir-accent"></span>
                    Director & Writer
                    <span className="w-8 h-[1px] bg-noir-accent"></span>
                </motion.p>
                
                <motion.h1 
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1.5, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                    className="font-display text-7xl md:text-9xl lg:text-[12rem] uppercase leading-none text-white tracking-tighter"
                    style={{ textShadow: '0 10px 40px rgba(0,0,0,0.8)' }}
                >
                    Aniston <br className="md:hidden" /> Jerald
                </motion.h1>

                <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1, delay: 1.5 }}
                    className="mt-12 flex flex-col items-center gap-2"
                >
                    <p className="font-mono text-noir-muted text-xs uppercase tracking-widest">
                        Scroll to unseal file
                    </p>
                    <div className="w-[1px] h-12 bg-gradient-to-b from-noir-accent to-transparent"></div>
                </motion.div>
            </div>
        </section>
    )
}
