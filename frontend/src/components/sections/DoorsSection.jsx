import React, { useState, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { LuServer, LuLayoutGrid, LuLayers, LuCpu, LuArrowRight } from 'react-icons/lu'
import { doors, projects } from '../../data/content'
import { Section } from '../ui/Section'

const DOOR_ICONS = {
  backend: LuServer,
  frontend: LuLayoutGrid,
  erp: LuLayers,
  ai: LuCpu,
}

const DOOR_VISUALS = {
  backend: {
    accent: 'var(--primary)',
    accentInk: 'var(--primary-strong)',
    tint: 'var(--primary-soft)',
    leafLight: 'from-[#3563EB] via-[#2553E6] to-[#1A3DA8]',
    leafDark: 'from-[#2A49A8] via-[#1E357D] to-[#142354]',
    labelText: 'text-white',
  },
  frontend: {
    accent: 'var(--primary)',
    accentInk: 'var(--primary-strong)',
    tint: 'var(--primary-soft)',
    leafLight: 'from-[#33466E] via-[#253556] to-[#17223B]',
    leafDark: 'from-[#243254] via-[#1A2540] to-[#10182C]',
    labelText: 'text-white',
  },
  erp: {
    accent: 'var(--primary)',
    accentInk: 'var(--primary-strong)',
    tint: 'var(--cream)',
    leafLight: 'from-[#4B5B7C] via-[#374563] to-[#263147]',
    leafDark: 'from-[#323E5C] via-[#252E47] to-[#1A2133]',
    labelText: 'text-white',
  },
  ai: {
    accent: 'var(--accent)',
    accentInk: 'var(--accent-strong)',
    tint: 'var(--accent-soft)',
    leafLight: 'from-[#FF7D60] via-[#E85C3D] to-[#B84026]',
    leafDark: 'from-[#A84630] via-[#7E3222] to-[#572116]',
    labelText: 'text-white',
  },
}

function ArchDoorCard({ door, isOpening, onEnterDoor }) {
  const vis = DOOR_VISUALS[door.accentKey] || DOOR_VISUALS.backend
  const DoorIcon = DOOR_ICONS[door.slug] || LuServer
  const projectCount = projects.filter((p) => p.doors?.includes(door.slug)).length

  return (
    <div className="flex flex-col items-center min-w-0">
      <button
        type="button"
        onClick={(e) => onEnterDoor(door, e.currentTarget)}
        aria-label={`Open ${door.title} door (${projectCount} projects)`}
        className="door-trigger group relative w-full max-w-[260px] max-md:max-w-none h-[340px] sm:h-[365px] max-md:h-[205px] rounded-t-[130px] max-md:rounded-t-[86px] rounded-b-2xl p-2 max-md:p-1.5 bg-surface-2 border border-border-strong door-perspective overflow-hidden text-left transition-all duration-300 hover:-translate-y-2 shadow-md hover:shadow-xl"
      >
        {/* Warm interior + light spill beam visible when ajar on hover */}
        <div
          className="relative w-full h-full rounded-t-[122px] max-md:rounded-t-[78px] rounded-b-xl overflow-hidden bg-bg border border-border flex flex-col items-center justify-center p-5 max-md:p-2.5 text-center"
          style={{
            backgroundImage: `radial-gradient(circle at center, ${vis.tint}, transparent 75%)`,
          }}
        >
          <div
            aria-hidden="true"
            className="door-light-spill absolute inset-0"
            style={{
              background: `linear-gradient(120deg, ${vis.tint} 0%, transparent 72%)`,
            }}
          />
          <DoorIcon className="w-8 h-8 max-md:w-5 max-md:h-5 mb-3 max-md:mb-1" style={{ color: vis.accentInk }} aria-hidden="true" />
          <span className="font-mono text-[10px] max-md:text-[11px] uppercase tracking-[0.2em] max-md:tracking-[0.08em] text-text-muted">
            {door.nameplate}
          </span>
          <span className="font-heading text-base max-md:text-xs font-bold text-text mt-1 leading-tight">
            {door.title}
          </span>
          <span
            className="mt-3 max-md:mt-1.5 inline-flex items-center gap-1 px-3 max-md:px-2 py-1 rounded-full font-mono text-[10px] max-md:text-[11px] uppercase tracking-wider font-semibold"
            style={{
              backgroundColor: vis.tint,
              color: vis.accentInk,
            }}
          >
            {projectCount} projects <LuArrowRight className="w-3 h-3" aria-hidden="true" />
          </span>
        </div>

        {/* Swinging 3D Door Leaf */}
        <div
          data-state={isOpening ? 'opening' : 'closed'}
          className={`door-leaf absolute inset-2 max-md:inset-1.5 rounded-t-[122px] max-md:rounded-t-[78px] rounded-b-xl bg-gradient-to-b ${vis.leafLight} dark:${vis.leafDark} border border-white/20 shadow-xl flex flex-col items-center justify-between py-8 max-md:py-3.5 px-4 max-md:px-2`}
        >
          {/* Upper Arch Inset with Icon */}
          <div className="w-4/5 h-24 max-md:h-11 rounded-t-full border border-white/25 bg-black/15 flex items-center justify-center">
            <DoorIcon className="w-7 h-7 max-md:w-5 max-md:h-5 text-white/90" aria-hidden="true" />
          </div>

          {/* Gold Nameplate */}
          <div className="relative z-10 px-3.5 max-md:px-2 py-2 max-md:py-1.5 rounded-lg bg-gradient-to-b from-[#F5D77F] via-[#D4AF37] to-[#9C7A1C] text-[#1A1304] shadow-[0_6px_16px_rgba(0,0,0,0.35)] border border-[#FFE8A3]/70 text-center w-full max-w-[180px]">
            <span className="block font-mono text-[9px] max-md:text-[11px] font-bold uppercase tracking-[0.18em] max-md:tracking-[0.08em] opacity-85">
              Door {door.number}
            </span>
            <span className="block font-heading text-xs sm:text-sm max-md:text-[11.5px] font-extrabold tracking-tight leading-tight mt-0.5">
              {door.title}
            </span>
          </div>

          {/* Lower Inset + Gold Handle */}
          <div className="relative w-4/5 h-24 max-md:h-11 rounded-lg border border-white/20 bg-black/15 flex items-center justify-end pr-3 max-md:pr-2">
            <span
              aria-hidden="true"
              className="w-3.5 h-3.5 max-md:w-2.5 max-md:h-2.5 rounded-full bg-gradient-to-br from-[#FDE68A] via-[#D4AF37] to-[#926F15] shadow-[0_2px_6px_rgba(0,0,0,0.45)] ring-2 ring-[#D4AF37]/40"
            />
          </div>
        </div>
      </button>
    </div>
  )
}

export function DoorsSection() {
  const navigate = useNavigate()
  const shouldReduceMotion = useReducedMotion()
  const [openingDoor, setOpeningDoor] = useState(null)
  const [zooming, setZooming] = useState(false)
  const timerRefs = useRef([])

  const clearTimers = () => {
    timerRefs.current.forEach((id) => clearTimeout(id))
    timerRefs.current = []
  }

  const handleEnterDoor = (door) => {
    if (openingDoor) return
    clearTimers()

    const isMobile =
      typeof window !== 'undefined' && window.matchMedia('(max-width: 767px)').matches

    if (shouldReduceMotion || isMobile) {
      setOpeningDoor(door)
      setZooming(true)
      const t = setTimeout(() => {
        navigate(`/doors/${door.slug}`)
      }, 240)
      timerRefs.current.push(t)
      return
    }

    setOpeningDoor(door)
    const zoomTimer = setTimeout(() => {
      setZooming(true)
    }, 460)
    const navTimer = setTimeout(() => {
      navigate(`/doors/${door.slug}`)
    }, 960)
    timerRefs.current.push(zoomTimer, navTimer)
  }

  const activeVis = openingDoor
    ? DOOR_VISUALS[openingDoor.accentKey] || DOOR_VISUALS.backend
    : null

  return (
    <>
      <Section
        id="doors"
        eyebrow="Interactive Rooms"
        eyebrowColor="var(--primary-strong)"
        title="Open a door. See what I build."
        description="Hover to peek inside or click any door to step into that room and inspect its dedicated stack and projects."
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 max-md:grid-cols-2 max-md:gap-2.5 lg:grid-cols-4 gap-6 sm:gap-7">
          {doors.map((door) => (
            <ArchDoorCard
              key={door.slug}
              door={door}
              isOpening={openingDoor?.slug === door.slug}
              onEnterDoor={handleEnterDoor}
            />
          ))}
        </div>
      </Section>

      {/* Camera Zoom-Through Portal Overlay */}
      <AnimatePresence>
        {zooming && openingDoor && activeVis && (
          <motion.div
            key="door-zoom-portal"
            aria-hidden="true"
            initial={
              shouldReduceMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.92 }
            }
            animate={
              shouldReduceMotion
                ? { opacity: 1 }
                : { opacity: 1, scale: 1.08 }
            }
            exit={{ opacity: 0 }}
            transition={{ duration: shouldReduceMotion ? 0.22 : 0.48, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-50 pointer-events-none flex items-center justify-center bg-bg"
            style={{
              backgroundImage: `radial-gradient(circle at center, ${activeVis.tint}, var(--bg) 72%)`,
            }}
          >
            <div className="text-center px-6">
              <span
                className="font-mono text-xs uppercase tracking-[0.24em] font-semibold block mb-2"
                style={{ color: activeVis.accentInk }}
              >
                {openingDoor.nameplate}
              </span>
              <p className="font-heading text-3xl sm:text-5xl font-extrabold text-text tracking-tight">
                {openingDoor.title}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
