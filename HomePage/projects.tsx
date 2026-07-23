"use client"
import React from 'react'
import { motion } from 'framer-motion'

const projects = [
    {
        title: 'Creative Script Writing & Story Development',
        description:
            'Developed original story concepts, scripts, and narrations for short films. Focused on storytelling techniques, dialogue writing, and creative expression. Completed one original feature-length screenplay and currently writing a second with a focus on suspense and cinematic storytelling.',
        tech: ['Screenplay Writing', 'Creative Writing', 'Storytelling'],
        link: '#',
    },
    {
        title: 'Student Database Management System',
        description:
            'Designed a basic database system to manage student records. Applied fundamental DBMS concepts such as data storage and retrieval, successfully managing over 1,000 student records accurately and efficiently.',
        tech: ['DBMS', 'SQL'],
        link: '#',
    },
]

export default function Projects() {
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
                <h2>Featured Projects</h2>
                <div className="projects-grid">
                    {projects.map((project, index) => (
                        <motion.div 
                            key={index} 
                            className="glass-card project-card"
                            whileHover={{ scale: 1.02 }}
                            transition={{ type: "spring", stiffness: 300 }}
                        >
                            <h3 className="project-title">{project.title}</h3>
                            <div className="project-tech">
                                {project.tech.map((tech, i) => (
                                    <span key={i} className="project-tech-tag">{tech}</span>
                                ))}
                            </div>
                            <p className="project-desc">{project.description}</p>
                            {project.link !== '#' && (
                                <a href={project.link} className="project-link">
                                    View Project →
                                </a>
                            )}
                        </motion.div>
                    ))}
                </div>
            </motion.div>
        </section>
    )
}
