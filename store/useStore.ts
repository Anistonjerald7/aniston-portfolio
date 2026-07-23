import { create } from 'zustand'

export type CameraMode = 'chase' | 'cockpit' | 'drone'

interface PortfolioState {
    currentSection: string
    setCurrentSection: (section: string) => void
    isNightMode: boolean
    toggleNightMode: () => void
    isMuted: boolean
    toggleMute: () => void
    scrollProgress: number
    setScrollProgress: (progress: number) => void
    cameraMode: CameraMode
    setCameraMode: (mode: CameraMode) => void
}

export const useStore = create<PortfolioState>((set) => ({
    currentSection: 'Departure',
    setCurrentSection: (section) => set({ currentSection: section }),
    isNightMode: false,
    toggleNightMode: () => set((state) => ({ isNightMode: !state.isNightMode })),
    isMuted: false,
    toggleMute: () => set((state) => ({ isMuted: !state.isMuted })),
    scrollProgress: 0,
    setScrollProgress: (progress) => set({ scrollProgress: progress }),
    cameraMode: 'chase',
    setCameraMode: (mode) => set({ cameraMode: mode }),
}))
