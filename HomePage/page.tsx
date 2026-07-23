"use client"
import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Hero from './hero'
import Projects from './projects'
import Skills from './skill'
import Contact from './contact'
import About from './about'
import './portfolio.css'

export default function Homepage() {
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        // Simulate a loading delay for the intro
        const timer = setTimeout(() => {
            setLoading(false)
        }, 3500)
        return () => clearTimeout(timer)
    }, [])

    return (
        <div className="relative w-full text-noir-text">
            <AnimatePresence>
                {loading && (
                    <motion.div
                        key="loader"
                        initial={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 1.5, ease: "easeInOut" }}
                        className="fixed inset-0 z-[200] bg-noir-black flex items-center justify-center pointer-events-none"
                    >
                        <motion.div 
                            initial={{ opacity: 0, scale: 0.95, filter: 'blur(10px)' }}
                            animate={{ opacity: [0, 1, 0.4, 1, 0.8, 1], scale: 1, filter: 'blur(0px)' }}
                            transition={{ 
                                duration: 2.5, 
                                ease: "circOut",
                                times: [0, 0.4, 0.5, 0.6, 0.8, 1] 
                            }}
                            className="text-center"
                        >
                            <h1 className="font-display text-5xl md:text-7xl text-white uppercase tracking-widest glitch-hover">
                                Aniston Jerald
                            </h1>
                            <p className="font-mono text-noir-accent tracking-[0.3em] mt-4 text-sm md:text-base uppercase">
                                Subject // Case File 01
                            </p>
                        </motion.div>
                        
                        {/* Spotlight Sweep Effect */}
                        <motion.div 
                            initial={{ left: '-100%', opacity: 0 }}
                            animate={{ left: '150%', opacity: [0, 0.5, 0] }}
                            transition={{ duration: 2, ease: [0.85, 0, 0.15, 1], delay: 0.5 }}
                            className="absolute top-0 bottom-0 w-[50vw] bg-gradient-to-r from-transparent via-noir-amber/20 to-transparent skew-x-[-20deg]"
                        />
                    </motion.div>
                )}
            </AnimatePresence>

            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: loading ? 0 : 1 }}
                transition={{ duration: 2, delay: 0.5 }}
            >
                <Hero />
                <About />
                <Projects />
                <Skills />
                <Contact />
            </motion.div>
        </div>
    )
}
