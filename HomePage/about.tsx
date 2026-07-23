"use client"
import React from 'react'
import { motion } from 'framer-motion'

export default function About() {
    return (
        <section className="section-container">
            <div className="waypoint"></div>
            <motion.div 
                className="timeline-item left"
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6 }}
            >
                <h2>About Me</h2>
                <div className="glass-card" style={{ padding: '3rem' }}>
                    <p className="about-text">
                        I&apos;m Aniston Jerald, a <span className="about-highlight">BSc Computer Science</span> undergraduate at Madras Christian College, Chennai, with a 
                        passion for both technology and creative storytelling. My coursework covers Data Structures &amp; Algorithms, 
                        Java, Python, C, and Database Management Systems, giving me a solid programming foundation. Beyond code, 
                        I am deeply passionate about <span className="about-highlight">filmmaking, screenplay writing, and visual storytelling</span> — I have completed 
                        one original feature-length screenplay and am currently writing my second. I thrive at the intersection 
                        of technology and creativity, constantly looking for ways to bring both worlds together.
                    </p>
                </div>
            </motion.div>
        </section>
    )
}
