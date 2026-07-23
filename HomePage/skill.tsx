"use client"
import React from 'react'
import { motion } from 'framer-motion'

const skills = [
    // Programming
    { category: 'Programming', name: 'C' },
    { category: 'Programming', name: 'Java' },
    { category: 'Programming', name: 'Python (Basic)' },
    // Database
    { category: 'Database', name: 'DBMS (Basic)' },
    // Creative Tools
    { category: 'Creative Tools', name: 'CapCut (Basic)' },
    { category: 'Creative Tools', name: 'Blender (Beginner)' },
    // Creative Skills
    { category: 'Creative Skills', name: 'Script & Screenplay Writing' },
    { category: 'Creative Skills', name: 'Creative Writing' },
    { category: 'Creative Skills', name: 'Storytelling' },
    // Soft Skills
    { category: 'Soft Skills', name: 'Teamwork' },
    { category: 'Soft Skills', name: 'Communication' },
    { category: 'Soft Skills', name: 'Creativity' },
]

export default function Skill() {
    const groupedSkills = skills.reduce((acc, skill) => {
        if (!acc[skill.category]) {
            acc[skill.category] = [];
        }
        acc[skill.category].push(skill.name);
        return acc;
    }, {} as Record<string, string[]>);

    return (
        <section className="section-container">
            <div className="waypoint"></div>
            <motion.div 
                className="timeline-item right"
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6 }}
            >
                <h2>Skills &amp; Toolkit</h2>
                <div className="skills-grid">
                    {Object.entries(groupedSkills).map(([category, items], i) => (
                        <motion.div 
                            key={category} 
                            className="glass-card skill-category"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1, duration: 0.5 }}
                        >
                            <h3 className="skill-category-title">{category}</h3>
                            <div className="skill-list">
                                {items.map((item, index) => (
                                    <span key={index} className="skill-tag">{item}</span>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </motion.div>
        </section>
    )
}
