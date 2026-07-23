"use client"
import React, { useEffect, useRef, useState } from 'react'
import Lenis from 'lenis'
import Chatbot from './Chatbot'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function ClientLayout({ children }: { children: React.ReactNode }) {
    const cursorRef = useRef<HTMLDivElement>(null)
    const [audioReady, setAudioReady] = useState(false)
    const audioRef = useRef<HTMLAudioElement>(null)

    useEffect(() => {
        // Initialize Lenis for smooth scroll
        const lenis = new Lenis({
            duration: 1.5,
            easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), 
            orientation: 'vertical',
            gestureOrientation: 'vertical',
            smoothWheel: true,
            wheelMultiplier: 0.8,
            infinite: false,
        })

        // GSAP ScrollTrigger integration with Lenis
        lenis.on('scroll', ScrollTrigger.update)

        gsap.ticker.add((time) => {
            lenis.raf(time * 1000)
        })

        gsap.ticker.lagSmoothing(0)

        // Custom Cursor
        const updateCursor = (e: MouseEvent) => {
            if (cursorRef.current) {
                gsap.to(cursorRef.current, {
                    x: e.clientX,
                    y: e.clientY,
                    duration: 0.15,
                    ease: "easeOut"
                })
            }
        }
        window.addEventListener('mousemove', updateCursor)

        return () => {
            window.removeEventListener('mousemove', updateCursor)
            lenis.destroy()
            gsap.ticker.remove((time) => lenis.raf(time * 1000))
        }
    }, [])

    const toggleAudio = () => {
        if (audioRef.current) {
            if (audioRef.current.paused) {
                audioRef.current.play()
                setAudioReady(true)
            } else {
                audioRef.current.pause()
                setAudioReady(false)
            }
        }
    }

    return (
        <>
            {/* Cinematic Backgrounds */}
            <div className="fixed inset-0 z-[-2] bg-noir-black pointer-events-none"></div>
            
            {/* Film Grain */}
            <div className="film-grain fixed inset-0 z-50 pointer-events-none opacity-40 mix-blend-overlay"></div>
            
            {/* Vignette */}
            <div className="vignette fixed inset-0 z-40 pointer-events-none"></div>

            {/* Custom Cursor */}
            <div 
                ref={cursorRef} 
                className="custom-cursor hidden md:block fixed top-0 left-0 w-8 h-8 rounded-full border border-noir-accent/50 pointer-events-none z-[100] mix-blend-screen -translate-x-1/2 -translate-y-1/2 transition-transform duration-100 ease-out"
                style={{ 
                    background: 'radial-gradient(circle, rgba(161,29,29,0.4) 0%, rgba(0,0,0,0) 70%)',
                    boxShadow: '0 0 20px rgba(161,29,29,0.2)'
                }}
            >
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1 h-1 bg-noir-accent rounded-full"></div>
            </div>

            {/* Ambient Audio Toggle */}
            <button 
                onClick={toggleAudio}
                className="fixed top-6 right-6 z-50 text-noir-text/60 hover:text-noir-accent transition-colors font-mono text-xs uppercase tracking-widest flex items-center gap-2"
            >
                {audioReady ? 'Mute' : 'Ambient'}
                <div className="flex gap-[2px] items-center h-3">
                    <span className={`w-[2px] bg-current transition-all duration-300 ${audioReady ? 'h-full animate-pulse' : 'h-[2px]'}`}></span>
                    <span className={`w-[2px] bg-current transition-all duration-300 delay-75 ${audioReady ? 'h-2/3 animate-pulse' : 'h-[2px]'}`}></span>
                    <span className={`w-[2px] bg-current transition-all duration-300 delay-150 ${audioReady ? 'h-full animate-pulse' : 'h-[2px]'}`}></span>
                </div>
            </button>
            <audio ref={audioRef} loop src="https://assets.mixkit.co/sfx/preview/mixkit-heavy-rain-and-thunder-1256.mp3" />

            {/* Main Content Area */}
            <main className="relative z-10 w-full min-h-screen selection:bg-noir-accent/30 selection:text-white">
                {children}
            </main>

            {/* Floating AI chatbot */}
            <Chatbot />
        </>
    )
}
