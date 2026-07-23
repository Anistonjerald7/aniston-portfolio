"use client"
import React, { useState, useRef, useEffect } from 'react'

// ─── Types ────────────────────────────────────────────────────────────────────
type Role = 'user' | 'assistant'
interface Message {
    role: Role
    content: string
}

// ─── Inline SVG Icons (no extra deps) ─────────────────────────────────────────
const BotIcon = () => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
        <line x1="12" y1="3" x2="12" y2="7" />
        <circle cx="9" cy="16" r="1" fill="currentColor" />
        <circle cx="15" cy="16" r="1" fill="currentColor" />
    </svg>
)

const CloseIcon = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
        <line x1="18" y1="6" x2="6" y2="18" />
        <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
)

const SendIcon = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="22" y1="2" x2="11" y2="13" />
        <polygon points="22 2 15 22 11 13 2 9 22 2" />
    </svg>
)

// ─── Thinking dots animation ───────────────────────────────────────────────────
const ThinkingDots = () => (
    <span style={{ display: 'inline-flex', gap: '4px', alignItems: 'center', padding: '2px 0' }}>
        {[0, 1, 2].map(i => (
            <span
                key={i}
                style={{
                    width: 7,
                    height: 7,
                    borderRadius: '50%',
                    background: '#d946ef',
                    display: 'inline-block',
                    animation: `chatDotBounce 1.2s ease-in-out ${i * 0.2}s infinite`,
                }}
            />
        ))}
        <style>{`
            @keyframes chatDotBounce {
                0%, 80%, 100% { transform: translateY(0); opacity: 0.5; }
                40% { transform: translateY(-6px); opacity: 1; }
            }
        `}</style>
    </span>
)

// ─── Chatbot Component ─────────────────────────────────────────────────────────
export default function Chatbot() {
    const [open, setOpen] = useState(false)
    const [messages, setMessages] = useState<Message[]>([
        {
            role: 'assistant',
            content: "Hi! I'm Aniston's portfolio assistant 👋 Ask me anything about his skills, projects, or background!",
        },
    ])
    const [input, setInput] = useState('')
    const [thinking, setThinking] = useState(false)
    const messagesEndRef = useRef<HTMLDivElement>(null)
    const inputRef = useRef<HTMLInputElement>(null)

    // Auto-scroll to latest message
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
    }, [messages, thinking])

    // Focus input when panel opens
    useEffect(() => {
        if (open) {
            setTimeout(() => inputRef.current?.focus(), 120)
        }
    }, [open])

    const sendMessage = async () => {
        const trimmed = input.trim()
        if (!trimmed || thinking) return

        const newMessages: Message[] = [...messages, { role: 'user', content: trimmed }]
        setMessages(newMessages)
        setInput('')
        setThinking(true)

        try {
            const res = await fetch('/api/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ messages: newMessages }),
            })
            const data = await res.json()
            setMessages(prev => [...prev, { role: 'assistant', content: data.reply ?? 'Sorry, I had trouble responding.' }])
        } catch {
            setMessages(prev => [
                ...prev,
                { role: 'assistant', content: 'Oops! Something went wrong. Please try again.' },
            ])
        } finally {
            setThinking(false)
        }
    }

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault()
            sendMessage()
        }
    }

    // ── Styles ────────────────────────────────────────────────────────────────
    const panelStyle: React.CSSProperties = {
        position: 'fixed',
        bottom: '5.5rem',
        right: '1.5rem',
        width: 'min(360px, calc(100vw - 2rem))',
        height: 520,
        background: 'rgba(14, 10, 20, 0.92)',
        backdropFilter: 'blur(18px)',
        WebkitBackdropFilter: 'blur(18px)',
        border: '1px solid rgba(139, 92, 246, 0.25)',
        borderRadius: 20,
        boxShadow: '0 8px 40px rgba(0,0,0,0.5), 0 0 0 1px rgba(217,70,239,0.08)',
        display: 'flex',
        flexDirection: 'column',
        zIndex: 9999,
        overflow: 'hidden',
        transform: open ? 'scale(1) translateY(0)' : 'scale(0.92) translateY(20px)',
        opacity: open ? 1 : 0,
        pointerEvents: open ? 'auto' : 'none',
        transition: 'transform 0.25s cubic-bezier(0.34,1.56,0.64,1), opacity 0.2s ease',
        transformOrigin: 'bottom right',
        fontFamily: 'Inter, sans-serif',
    }

    const headerStyle: React.CSSProperties = {
        display: 'flex',
        alignItems: 'center',
        gap: '0.6rem',
        padding: '1rem 1.25rem',
        borderBottom: '1px solid rgba(255,255,255,0.06)',
        background: 'linear-gradient(135deg, rgba(139,92,246,0.15) 0%, rgba(217,70,239,0.1) 100%)',
        flexShrink: 0,
    }

    const messagesAreaStyle: React.CSSProperties = {
        flex: 1,
        overflowY: 'auto',
        padding: '1rem 1rem 0.5rem',
        display: 'flex',
        flexDirection: 'column',
        gap: '0.75rem',
        scrollbarWidth: 'thin',
        scrollbarColor: 'rgba(139,92,246,0.3) transparent',
    }

    const inputRowStyle: React.CSSProperties = {
        display: 'flex',
        alignItems: 'center',
        gap: '0.5rem',
        padding: '0.75rem 1rem',
        borderTop: '1px solid rgba(255,255,255,0.06)',
        flexShrink: 0,
    }

    const toggleButtonStyle: React.CSSProperties = {
        position: 'fixed',
        bottom: '1.5rem',
        right: '1.5rem',
        width: 56,
        height: 56,
        borderRadius: '50%',
        background: 'linear-gradient(135deg, #8b5cf6 0%, #d946ef 100%)',
        border: 'none',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: '#fff',
        zIndex: 10000,
        boxShadow: '0 4px 20px rgba(139,92,246,0.5)',
        transition: 'transform 0.2s ease, box-shadow 0.2s ease',
    }

    return (
        <>
            {/* Chat Panel */}
            <div style={panelStyle} role="dialog" aria-label="Portfolio chatbot">
                {/* Header */}
                <div style={headerStyle}>
                    <div style={{
                        width: 34, height: 34, borderRadius: '50%',
                        background: 'linear-gradient(135deg, #8b5cf6, #d946ef)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        color: '#fff', flexShrink: 0,
                    }}>
                        <BotIcon />
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                        <p style={{ margin: 0, fontWeight: 600, color: '#f8fafc', fontSize: '0.95rem', fontFamily: 'Outfit, sans-serif' }}>
                            Aniston&apos;s Assistant
                        </p>
                        <p style={{ margin: 0, fontSize: '0.75rem', color: '#94a3b8' }}>
                            Ask me anything about Aniston ✦
                        </p>
                    </div>
                    <button
                        onClick={() => setOpen(false)}
                        aria-label="Close chat"
                        style={{
                            background: 'none', border: 'none', cursor: 'pointer',
                            color: '#94a3b8', padding: 4, borderRadius: 8,
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            transition: 'color 0.2s',
                        }}
                        onMouseEnter={e => (e.currentTarget.style.color = '#f8fafc')}
                        onMouseLeave={e => (e.currentTarget.style.color = '#94a3b8')}
                    >
                        <CloseIcon />
                    </button>
                </div>

                {/* Messages */}
                <div style={messagesAreaStyle}>
                    {messages.map((msg, i) => (
                        <div
                            key={i}
                            style={{
                                display: 'flex',
                                justifyContent: msg.role === 'user' ? 'flex-end' : 'flex-start',
                                animation: 'chatMsgIn 0.22s ease',
                            }}
                        >
                            <div style={{
                                maxWidth: '82%',
                                padding: '0.6rem 0.9rem',
                                borderRadius: msg.role === 'user' ? '16px 16px 4px 16px' : '16px 16px 16px 4px',
                                background: msg.role === 'user'
                                    ? 'linear-gradient(135deg, #8b5cf6 0%, #d946ef 100%)'
                                    : 'rgba(255,255,255,0.05)',
                                border: msg.role === 'assistant' ? '1px solid rgba(255,255,255,0.08)' : 'none',
                                color: '#f8fafc',
                                fontSize: '0.88rem',
                                lineHeight: 1.55,
                                wordBreak: 'break-word',
                            }}>
                                {msg.content}
                            </div>
                        </div>
                    ))}

                    {/* Thinking indicator */}
                    {thinking && (
                        <div style={{ display: 'flex', justifyContent: 'flex-start', animation: 'chatMsgIn 0.22s ease' }}>
                            <div style={{
                                padding: '0.6rem 0.9rem',
                                borderRadius: '16px 16px 16px 4px',
                                background: 'rgba(255,255,255,0.05)',
                                border: '1px solid rgba(255,255,255,0.08)',
                            }}>
                                <ThinkingDots />
                            </div>
                        </div>
                    )}
                    <div ref={messagesEndRef} />
                </div>

                {/* Input row */}
                <div style={inputRowStyle}>
                    <input
                        ref={inputRef}
                        type="text"
                        id="chatbot-input"
                        value={input}
                        onChange={e => setInput(e.target.value)}
                        onKeyDown={handleKeyDown}
                        disabled={thinking}
                        placeholder="Ask something…"
                        style={{
                            flex: 1,
                            background: 'rgba(255,255,255,0.05)',
                            border: '1px solid rgba(255,255,255,0.1)',
                            borderRadius: 12,
                            padding: '0.55rem 0.9rem',
                            color: '#f8fafc',
                            fontSize: '0.875rem',
                            outline: 'none',
                            fontFamily: 'Inter, sans-serif',
                            transition: 'border-color 0.2s',
                        }}
                        onFocus={e => (e.target.style.borderColor = 'rgba(139,92,246,0.6)')}
                        onBlur={e => (e.target.style.borderColor = 'rgba(255,255,255,0.1)')}
                    />
                    <button
                        id="chatbot-send"
                        onClick={sendMessage}
                        disabled={thinking || !input.trim()}
                        aria-label="Send message"
                        style={{
                            width: 38, height: 38, borderRadius: 10, flexShrink: 0,
                            background: thinking || !input.trim()
                                ? 'rgba(139,92,246,0.25)'
                                : 'linear-gradient(135deg, #8b5cf6 0%, #d946ef 100%)',
                            border: 'none', cursor: thinking || !input.trim() ? 'not-allowed' : 'pointer',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            color: '#fff', transition: 'all 0.2s ease',
                        }}
                    >
                        <SendIcon />
                    </button>
                </div>
            </div>

            {/* Toggle button */}
            <button
                id="chatbot-toggle"
                onClick={() => setOpen(prev => !prev)}
                style={toggleButtonStyle}
                aria-label={open ? 'Close chat' : 'Open chat'}
                aria-expanded={open}
                onMouseEnter={e => {
                    e.currentTarget.style.transform = 'scale(1.1)'
                    e.currentTarget.style.boxShadow = '0 6px 28px rgba(139,92,246,0.7)'
                }}
                onMouseLeave={e => {
                    e.currentTarget.style.transform = 'scale(1)'
                    e.currentTarget.style.boxShadow = '0 4px 20px rgba(139,92,246,0.5)'
                }}
            >
                {open ? <CloseIcon /> : <BotIcon />}
            </button>

            <style>{`
                @keyframes chatMsgIn {
                    from { opacity: 0; transform: translateY(6px); }
                    to   { opacity: 1; transform: translateY(0); }
                }
            `}</style>
        </>
    )
}
