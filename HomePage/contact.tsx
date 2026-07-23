"use client"
import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { MapPin, Send, CheckCircle, AlertCircle, Loader2 } from 'lucide-react'

const contactInfo = {
    email: 'anistonjerald@gmail.com',
    phone: '+91 7010958787',
    location: 'Chennai, Tamil Nadu',
    github: '[ADD YOUR GITHUB URL]',
    linkedin: '[ADD YOUR LINKEDIN URL]',
}

type FormStatus = 'idle' | 'sending' | 'success' | 'error'

export default function Contact() {
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [message, setMessage] = useState('')
    const [status, setStatus] = useState<FormStatus>('idle')
    const [errorMsg, setErrorMsg] = useState('')

    const [focusedField, setFocusedField] = useState<string | null>(null)

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        setStatus('sending')
        setErrorMsg('')

        const formspreeUrl = process.env.NEXT_PUBLIC_FORMSPREE_URL
        if (!formspreeUrl) {
            setStatus('error')
            setErrorMsg('Contact form is not configured. Please use the email link below.')
            return
        }

        try {
            const res = await fetch(formspreeUrl, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json',
                },
                body: JSON.stringify({ name, email, message }),
            })

            if (res.ok) {
                setStatus('success')
                setName('')
                setEmail('')
                setMessage('')
            } else {
                const data = await res.json().catch(() => ({}))
                setStatus('error')
                setErrorMsg(
                    (data as { error?: string }).error ||
                    'Something went wrong. Please try again or use the email link below.'
                )
            }
        } catch {
            setStatus('error')
            setErrorMsg('Network error. Please check your connection and try again.')
        }
    }

    const inputStyle = (fieldName: string): React.CSSProperties => ({
        width: '100%',
        background: focusedField === fieldName
            ? 'rgba(139, 92, 246, 0.08)'
            : 'rgba(255, 255, 255, 0.03)',
        border: `1px solid ${focusedField === fieldName
            ? 'rgba(139, 92, 246, 0.6)'
            : 'rgba(255, 255, 255, 0.08)'}`,
        borderRadius: '10px',
        padding: '0.75rem 1rem',
        color: '#f8fafc',
        fontSize: '0.95rem',
        outline: 'none',
        transition: 'all 0.25s ease',
        boxSizing: 'border-box',
        fontFamily: 'Inter, sans-serif',
        boxShadow: focusedField === fieldName
            ? '0 0 0 3px rgba(139, 92, 246, 0.15)'
            : 'none',
    })

    const labelStyle: React.CSSProperties = {
        fontSize: '0.8rem',
        textTransform: 'uppercase',
        letterSpacing: '0.08em',
        color: '#94a3b8',
        display: 'block',
        marginBottom: '0.4rem',
        fontWeight: 500,
    }

    return (
        <section className="section-container" style={{ paddingBottom: '12rem' }}>
            <div className="waypoint" style={{ top: 'auto', bottom: '6rem' }}></div>
            <motion.div
                className="timeline-item right"
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6 }}
            >
                <h2>Get In Touch</h2>
                <div className="contact-wrapper">

                    {/* ── Contact Form ── */}
                    <motion.div
                        className="glass-card contact-card"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                    >
                        <p style={{
                            color: '#94a3b8',
                            fontSize: '0.95rem',
                            marginBottom: '1.75rem',
                            lineHeight: 1.6,
                        }}>
                            Have a project in mind or just want to say hello? Drop me a message below.
                        </p>

                        {status === 'success' ? (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                style={{
                                    display: 'flex',
                                    flexDirection: 'column',
                                    alignItems: 'center',
                                    gap: '0.75rem',
                                    padding: '2rem 1rem',
                                    textAlign: 'center',
                                }}
                            >
                                <CheckCircle size={40} color="#22c55e" />
                                <p style={{ color: '#f8fafc', fontSize: '1.05rem', fontWeight: 500, margin: 0 }}>
                                    Thanks! I&apos;ll get back to you soon.
                                </p>
                                <button
                                    onClick={() => setStatus('idle')}
                                    style={{
                                        marginTop: '0.5rem',
                                        background: 'none',
                                        border: '1px solid rgba(255,255,255,0.1)',
                                        borderRadius: '8px',
                                        color: '#94a3b8',
                                        padding: '0.4rem 1rem',
                                        fontSize: '0.85rem',
                                        cursor: 'pointer',
                                        transition: 'all 0.2s ease',
                                        fontFamily: 'Inter, sans-serif',
                                    }}
                                    onMouseEnter={e => {
                                        (e.target as HTMLButtonElement).style.color = '#f8fafc'
                                        ;(e.target as HTMLButtonElement).style.borderColor = 'rgba(255,255,255,0.25)'
                                    }}
                                    onMouseLeave={e => {
                                        (e.target as HTMLButtonElement).style.color = '#94a3b8'
                                        ;(e.target as HTMLButtonElement).style.borderColor = 'rgba(255,255,255,0.1)'
                                    }}
                                >
                                    Send another message
                                </button>
                            </motion.div>
                        ) : (
                            <form onSubmit={handleSubmit} noValidate>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>

                                    {/* Name */}
                                    <div>
                                        <label htmlFor="contact-name" style={labelStyle}>Name</label>
                                        <input
                                            id="contact-name"
                                            type="text"
                                            required
                                            placeholder="Your name"
                                            value={name}
                                            onChange={e => setName(e.target.value)}
                                            onFocus={() => setFocusedField('name')}
                                            onBlur={() => setFocusedField(null)}
                                            style={inputStyle('name')}
                                            disabled={status === 'sending'}
                                        />
                                    </div>

                                    {/* Email */}
                                    <div>
                                        <label htmlFor="contact-email" style={labelStyle}>Email</label>
                                        <input
                                            id="contact-email"
                                            type="email"
                                            required
                                            placeholder="your@email.com"
                                            value={email}
                                            onChange={e => setEmail(e.target.value)}
                                            onFocus={() => setFocusedField('email')}
                                            onBlur={() => setFocusedField(null)}
                                            style={inputStyle('email')}
                                            disabled={status === 'sending'}
                                        />
                                    </div>

                                    {/* Message */}
                                    <div>
                                        <label htmlFor="contact-message" style={labelStyle}>Message</label>
                                        <textarea
                                            id="contact-message"
                                            required
                                            placeholder="What's on your mind?"
                                            rows={5}
                                            value={message}
                                            onChange={e => setMessage(e.target.value)}
                                            onFocus={() => setFocusedField('message')}
                                            onBlur={() => setFocusedField(null)}
                                            style={{
                                                ...inputStyle('message'),
                                                resize: 'vertical',
                                                minHeight: '120px',
                                            }}
                                            disabled={status === 'sending'}
                                        />
                                    </div>

                                    {/* Error message */}
                                    {status === 'error' && (
                                        <motion.div
                                            initial={{ opacity: 0, y: -4 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            style={{
                                                display: 'flex',
                                                alignItems: 'flex-start',
                                                gap: '0.5rem',
                                                padding: '0.75rem 1rem',
                                                background: 'rgba(239, 68, 68, 0.08)',
                                                border: '1px solid rgba(239, 68, 68, 0.25)',
                                                borderRadius: '10px',
                                                color: '#fca5a5',
                                                fontSize: '0.875rem',
                                                lineHeight: 1.5,
                                            }}
                                        >
                                            <AlertCircle size={16} style={{ flexShrink: 0, marginTop: '2px' }} />
                                            <span>{errorMsg}</span>
                                        </motion.div>
                                    )}

                                    {/* Submit */}
                                    <motion.button
                                        type="submit"
                                        disabled={status === 'sending'}
                                        whileHover={status !== 'sending' ? { scale: 1.02 } : {}}
                                        whileTap={status !== 'sending' ? { scale: 0.98 } : {}}
                                        style={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            gap: '0.5rem',
                                            padding: '0.8rem 1.75rem',
                                            background: status === 'sending'
                                                ? 'rgba(139, 92, 246, 0.4)'
                                                : 'linear-gradient(135deg, #8b5cf6 0%, #d946ef 100%)',
                                            border: 'none',
                                            borderRadius: '10px',
                                            color: '#fff',
                                            fontSize: '0.95rem',
                                            fontWeight: 600,
                                            cursor: status === 'sending' ? 'not-allowed' : 'pointer',
                                            fontFamily: 'Outfit, sans-serif',
                                            letterSpacing: '0.02em',
                                            transition: 'opacity 0.2s ease',
                                            opacity: status === 'sending' ? 0.7 : 1,
                                            alignSelf: 'flex-start',
                                        }}
                                    >
                                        {status === 'sending' ? (
                                            <>
                                                <Loader2 size={16} style={{ animation: 'spin 1s linear infinite' }} />
                                                Sending...
                                            </>
                                        ) : (
                                            <>
                                                <Send size={16} />
                                                Send Message
                                            </>
                                        )}
                                    </motion.button>
                                </div>
                            </form>
                        )}
                    </motion.div>

                    {/* ── Existing contact info card ── */}
                    <div className="glass-card contact-card">
                        <div className="contact-item">
                            <span className="contact-label">Email</span>
                            <a href={`mailto:${contactInfo.email}`} className="contact-value">{contactInfo.email}</a>
                        </div>
                        <div className="contact-item">
                            <span className="contact-label">Phone</span>
                            <span className="contact-value">{contactInfo.phone}</span>
                        </div>
                        <div className="contact-item">
                            <span className="contact-label">Location</span>
                            <span className="contact-value">{contactInfo.location}</span>
                        </div>
                        <div style={{ display: 'flex', gap: '2rem', justifyContent: 'center', marginTop: '2rem' }}>
                            <div className="contact-item">
                                <span className="contact-label">GitHub</span>
                                <a href={contactInfo.github} className="contact-value" style={{ fontSize: '1rem' }}>Profile</a>
                            </div>
                            <div className="contact-item">
                                <span className="contact-label">LinkedIn</span>
                                <a href={contactInfo.linkedin} className="contact-value" style={{ fontSize: '1rem' }}>Profile</a>
                            </div>
                        </div>
                    </div>

                </div>
            </motion.div>

            <motion.div
                initial={{ scale: 0, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                style={{
                    position: 'absolute',
                    bottom: '2rem',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    textAlign: 'center',
                    color: '#94a3b8'
                }}
            >
                <MapPin size={32} color="#d946ef" style={{ margin: '0 auto 0.5rem auto' }} />
                <p style={{ fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Destination Reached</p>
            </motion.div>

            {/* Keyframe for spinner */}
            <style>{`
                @keyframes spin {
                    from { transform: rotate(0deg); }
                    to { transform: rotate(360deg); }
                }
            `}</style>
        </section>
    )
}
