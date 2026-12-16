/* eslint-disable react/no-unknown-property */
import React, { useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { ContactShadows, RoundedBox } from '@react-three/drei'
import * as THREE from 'three'

const CODE_LINES = [
  'const fenil = {',
  '  role: "Python Backend & Full Stack Developer",',
  '  stack: ["Python", "Django", "React", "PostgreSQL"],',
  '  built: ["CMHP ERP", "HRMS", "AI Leads Generation"],',
  '  status: "open to work",',
  '};',
]

const FULL_CODE_TEXT = CODE_LINES.join('\n')

function createStickyTexture(bgHex, textColor, label) {
  const canvas = document.createElement('canvas')
  canvas.width = 256
  canvas.height = 256
  const ctx = canvas.getContext('2d')

  ctx.fillStyle = bgHex
  ctx.fillRect(0, 0, 256, 256)

  // Subtle top tape/adhesive strip
  ctx.fillStyle = 'rgba(0,0,0,0.06)'
  ctx.fillRect(0, 0, 256, 28)

  ctx.fillStyle = textColor
  ctx.font = '700 38px "JetBrains Mono", monospace'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'

  const words = label.split(' ')
  if (words.length > 1) {
    ctx.fillText(words[0], 128, 114)
    ctx.fillText(words.slice(1).join(' '), 128, 162)
  } else {
    ctx.fillText(label, 128, 138)
  }

  const tex = new THREE.CanvasTexture(canvas)
  tex.colorSpace = THREE.SRGBColorSpace
  tex.needsUpdate = true
  return tex
}

function createSkillsCoverTexture() {
  const canvas = document.createElement('canvas')
  canvas.width = 512
  canvas.height = 680
  const ctx = canvas.getContext('2d')

  // Deep blue cover
  ctx.fillStyle = '#2553E6'
  ctx.fillRect(0, 0, 512, 680)

  // Subtle light border rule
  ctx.strokeStyle = 'rgba(246, 248, 252, 0.38)'
  ctx.lineWidth = 4
  ctx.strokeRect(28, 28, 456, 624)

  // Spine shade
  ctx.fillStyle = 'rgba(14, 20, 36, 0.25)'
  ctx.fillRect(0, 0, 32, 680)

  // Coral accent bar
  ctx.fillStyle = '#FF6B4A'
  ctx.fillRect(216, 178, 80, 7)

  // Main title: Skills
  ctx.fillStyle = '#F6F8FC'
  ctx.font = '700 72px "Plus Jakarta Sans", sans-serif'
  ctx.textAlign = 'center'
  ctx.fillText('Skills', 264, 272)

  // Subtitle
  ctx.fillStyle = 'rgba(246, 248, 252, 0.78)'
  ctx.font = '500 20px "JetBrains Mono", monospace'
  ctx.fillText('STACK & ARCHITECTURE', 264, 322)

  // Signature style author name at bottom
  ctx.fillStyle = '#F6F8FC'
  ctx.font = 'italic 600 36px Georgia, "Times New Roman", serif'
  ctx.fillText('Fenil Rami', 264, 575)

  const tex = new THREE.CanvasTexture(canvas)
  tex.colorSpace = THREE.SRGBColorSpace
  tex.needsUpdate = true
  return tex
}

function paintLaptopScreen(ctx, width, height, charCount, blinkOn, isDark) {
  ctx.fillStyle = isDark ? '#0B101D' : '#10172A'
  ctx.fillRect(0, 0, width, height)

  // Window header bar
  ctx.fillStyle = isDark ? '#141B30' : '#19223B'
  ctx.fillRect(0, 0, width, 44)

  // Window dots (coral, cool white, blue)
  const dotColors = ['#FF6B4A', '#EDF1FA', '#6B8CFF']
  dotColors.forEach((col, i) => {
    ctx.fillStyle = col
    ctx.beginPath()
    ctx.arc(28 + i * 24, 22, 6, 0, Math.PI * 2)
    ctx.fill()
  })

  ctx.fillStyle = '#9AA6C3'
  ctx.font = '500 16px "JetBrains Mono", monospace'
  ctx.textAlign = 'left'
  ctx.fillText('fenil.config.js', 112, 27)

  // Code area
  const visibleText = FULL_CODE_TEXT.slice(0, charCount)
  const lines = visibleText.split('\n')

  ctx.font = '600 19px "JetBrains Mono", monospace'
  const startY = 92
  const lineH = 44

  lines.forEach((line, idx) => {
    const y = startY + idx * lineH

    // Line number
    ctx.fillStyle = '#56607A'
    ctx.fillText(String(idx + 1), 22, y)

    // Simple readable token color split
    if (line.includes('const ')) {
      ctx.fillStyle = '#FF8466'
      ctx.fillText('const', 56, y)
      ctx.fillStyle = '#6B8CFF'
      ctx.fillText(line.slice(5), 112, y)
    } else if (line.includes(':')) {
      const colonIdx = line.indexOf(':')
      const keyPart = line.slice(0, colonIdx + 1)
      const valPart = line.slice(colonIdx + 1)
      ctx.fillStyle = '#8FA9FF'
      ctx.fillText(keyPart, 56, y)
      ctx.fillStyle = '#EDF1FA'
      ctx.fillText(valPart, 56 + ctx.measureText(keyPart).width, y)
    } else {
      ctx.fillStyle = '#FF8466'
      ctx.fillText(line, 56, y)
    }

    // Blinking cursor at end of last visible line
    if (idx === lines.length - 1 && blinkOn) {
      const cursorX = 56 + ctx.measureText(line).width + 4
      ctx.fillStyle = '#6B8CFF'
      ctx.fillRect(cursorX, y - 17, 11, 22)
    }
  })
}

function getStaggerOffset(progress, delay) {
  const t = THREE.MathUtils.clamp((progress - delay) / 0.48, 0, 1)
  const eased = 1 - Math.pow(1 - t, 3)
  return {
    y: (1 - eased) * 0.42,
    scale: 0.92 + eased * 0.08,
  }
}

function DeskSceneContent({
  isDark,
  lampOn,
  introDone,
  dollyActive,
  steamBurstCount,
  onClickLaptop,
  onClickSkills,
  onClickLamp,
  onClickMug,
  onHoverChange,
}) {
  const { gl } = useThree()

  const rootRef = useRef(null)
  const shelfRef = useRef(null)
  const plantGroupRef = useRef(null)
  const screenMatRef = useRef(null)
  const screenResRef = useRef(null)
  const laptopRef = useRef(null)
  const skillsBookRef = useRef(null)
  const lampRef = useRef(null)
  const mugRef = useRef(null)
  const plantLeafRefs = useRef([])
  const steamRefs = useRef([])
  const dustRef = useRef(null)
  const ambientLightRef = useRef(null)
  const keyLightRef = useRef(null)
  const lampPointLightRef = useRef(null)
  const screenPointLightRef = useRef(null)
  const bulbMatRef = useRef(null)
  const lampShadeGlowRef = useRef(null)

  const [hoveredId, setHoveredId] = useState(null)
  const pointerTarget = useRef({ x: 0, y: 0 })
  const entranceProgress = useRef(introDone ? 1 : 0)
  const dollyProgress = useRef(0)
  const burstTimer = useRef(0)
  const prevBurstCount = useRef(steamBurstCount)

  const typingState = useRef({
    charCount: 16,
    acc: 0,
    pauseAcc: 0,
    blinkAcc: 0,
    blinkOn: true,
    lastPaintedKey: '',
  })

  // Procedural sticky notes + Skills book texture
  const textures = useMemo(() => {
    return {
      skillsCover: createSkillsCoverTexture(),
      noteRest: createStickyTexture('#EDF2FD', '#131A2B', 'REST APIs'),
      noteDjango: createStickyTexture('#FF8466', '#131A2B', 'Django'),
      noteRbac: createStickyTexture('#6B8CFF', '#0E1424', 'RBAC'),
    }
  }, [])

  // Dust particle seed positions inside lamp cone
  const dustSeeds = useMemo(() => {
    const count = 22
    const positions = new Float32Array(count * 3)
    const phases = []
    for (let i = 0; i < count; i++) {
      positions[i * 3] = -1.15 + (Math.sin(i * 12.7) * 0.5 + 0.5) * 0.95
      positions[i * 3 + 1] = 0.28 + (Math.cos(i * 4.3) * 0.5 + 0.5) * 1.15
      positions[i * 3 + 2] = -0.55 + (Math.sin(i * 7.1) * 0.5 + 0.5) * 0.95
      phases.push(i * 0.65)
    }
    return { count, positions, phases }
  }, [])

  useEffect(() => {
    const canvas = document.createElement('canvas')
    canvas.width = 768
    canvas.height = 460
    const ctx = canvas.getContext('2d')
    paintLaptopScreen(ctx, 768, 460, FULL_CODE_TEXT.length, true, true)
    const tex = new THREE.CanvasTexture(canvas)
    tex.colorSpace = THREE.SRGBColorSpace
    screenResRef.current = { canvas, ctx, tex }

    if (screenMatRef.current) {
      screenMatRef.current.map = tex
      screenMatRef.current.needsUpdate = true
    }

    return () => {
      tex.dispose()
      Object.values(textures).forEach((t) => t.dispose())
    }
  }, [textures])

  useEffect(() => {
    if (steamBurstCount !== prevBurstCount.current) {
      prevBurstCount.current = steamBurstCount
      burstTimer.current = 1.6
    }
  }, [steamBurstCount])

  useEffect(() => {
    const dom = gl.domElement
    const handleMove = (e) => {
      const rect = dom.getBoundingClientRect()
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1
      const ny = -(((e.clientY - rect.top) / rect.height) * 2 - 1)
      pointerTarget.current = {
        x: THREE.MathUtils.clamp(nx, -1, 1),
        y: THREE.MathUtils.clamp(ny, -1, 1),
      }
    }
    const handleLeave = () => {
      pointerTarget.current = { x: 0, y: 0 }
    }
    dom.addEventListener('pointermove', handleMove)
    dom.addEventListener('pointerleave', handleLeave)
    return () => {
      dom.removeEventListener('pointermove', handleMove)
      dom.removeEventListener('pointerleave', handleLeave)
    }
  }, [gl])

  const handleHover = (id, label) => {
    setHoveredId(id)
    onHoverChange?.(label)
  }

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05)
    const t = state.clock.elapsedTime

    // 1. Entrance progress after introDone
    if (introDone && entranceProgress.current < 1) {
      entranceProgress.current = Math.min(1, entranceProgress.current + dt * 0.95)
    }

    // 2. Smooth theme lighting + subtle lamp flicker + toggle interpolation
    const targetAmbient = isDark ? 0.42 : 1.05
    const targetKey = isDark ? 0.72 : 1.35
    const lampFlicker = lampOn
      ? 1 + Math.sin(t * 2.1) * 0.05 + Math.sin(t * 7.3) * 0.025 + Math.cos(t * 13.7) * 0.015
      : 0
    const targetLampIntensity = lampOn
      ? (isDark ? 3.8 : 1.55) * lampFlicker * entranceProgress.current
      : 0

    if (ambientLightRef.current) {
      ambientLightRef.current.intensity = THREE.MathUtils.lerp(
        ambientLightRef.current.intensity,
        targetAmbient,
        dt * 4.5
      )
    }
    if (keyLightRef.current) {
      keyLightRef.current.intensity = THREE.MathUtils.lerp(
        keyLightRef.current.intensity,
        targetKey,
        dt * 4.5
      )
    }
    if (lampPointLightRef.current) {
      lampPointLightRef.current.intensity = THREE.MathUtils.lerp(
        lampPointLightRef.current.intensity,
        targetLampIntensity,
        dt * 6
      )
    }
    if (screenPointLightRef.current) {
      const targetScreenLight = (isDark ? 1.15 : 0.32) * entranceProgress.current
      screenPointLightRef.current.intensity = THREE.MathUtils.lerp(
        screenPointLightRef.current.intensity,
        targetScreenLight,
        dt * 5
      )
    }
    if (bulbMatRef.current) {
      const targetEmissive = lampOn ? (isDark ? 2.4 : 1.35) * lampFlicker : 0.08
      bulbMatRef.current.emissiveIntensity = THREE.MathUtils.lerp(
        bulbMatRef.current.emissiveIntensity,
        targetEmissive,
        dt * 6
      )
    }
    if (lampShadeGlowRef.current) {
      lampShadeGlowRef.current.material.opacity = THREE.MathUtils.lerp(
        lampShadeGlowRef.current.material.opacity,
        lampOn ? (isDark ? 0.22 : 0.08) * lampFlicker : 0,
        dt * 6
      )
    }

    // 3. Staggered entrance settle + layered mouse depth parallax per desk object
    const px = pointerTarget.current.x
    const py = pointerTarget.current.y
    if (rootRef.current) {
      const targetRotY = -0.14 + px * 0.05
      const targetRotX = 0.02 - py * 0.025
      rootRef.current.rotation.y = THREE.MathUtils.lerp(rootRef.current.rotation.y, targetRotY, dt * 4)
      rootRef.current.rotation.x = THREE.MathUtils.lerp(rootRef.current.rotation.x, targetRotX, dt * 4)
    }

    if (shelfRef.current) {
      shelfRef.current.position.x = THREE.MathUtils.lerp(shelfRef.current.position.x, 0.28 - px * 0.04, dt * 4.5)
      shelfRef.current.position.y = THREE.MathUtils.lerp(shelfRef.current.position.y, 1.82 + py * 0.025, dt * 4.5)
    }

    const ep = entranceProgress.current
    if (laptopRef.current) {
      const st = getStaggerOffset(ep, 0.08)
      const hoverScale = hoveredId === 'laptop' ? 1.035 : 1
      laptopRef.current.position.x = THREE.MathUtils.lerp(laptopRef.current.position.x, 0.02 + px * 0.045, dt * 5)
      laptopRef.current.position.y = 0.05 + st.y
      laptopRef.current.scale.setScalar(st.scale * hoverScale)
    }
    if (skillsBookRef.current) {
      const st = getStaggerOffset(ep, 0.2)
      const targetY = 0.31 + st.y + (hoveredId === 'skills' ? 0.05 : 0)
      skillsBookRef.current.position.x = THREE.MathUtils.lerp(skillsBookRef.current.position.x, 1.22 + px * 0.06, dt * 5)
      skillsBookRef.current.position.y = THREE.MathUtils.lerp(skillsBookRef.current.position.y, targetY, dt * 8)
      skillsBookRef.current.scale.setScalar(st.scale * (hoveredId === 'skills' ? 1.04 : 1))
    }
    if (lampRef.current) {
      const st = getStaggerOffset(ep, 0.14)
      lampRef.current.position.x = THREE.MathUtils.lerp(lampRef.current.position.x, -1.25 + px * 0.055, dt * 5)
      lampRef.current.position.y = 0.05 + st.y
      lampRef.current.scale.setScalar(st.scale * (hoveredId === 'lamp' ? 1.03 : 1))
    }
    if (mugRef.current) {
      const st = getStaggerOffset(ep, 0.26)
      mugRef.current.position.x = THREE.MathUtils.lerp(mugRef.current.position.x, 0.92 + px * 0.09, dt * 5)
      mugRef.current.position.y = 0.05 + st.y
      mugRef.current.scale.setScalar(st.scale * (hoveredId === 'mug' ? 1.05 : 1))
    }
    if (plantGroupRef.current) {
      plantGroupRef.current.position.x = THREE.MathUtils.lerp(plantGroupRef.current.position.x, -1.42 + px * 0.095, dt * 5)
    }

    // 4. Plant gentle sway
    plantLeafRefs.current.forEach((leaf, idx) => {
      if (!leaf) return
      leaf.rotation.z = Math.sin(t * 1.35 + idx * 1.1) * 0.055
    })

    // 5. Mug steam rise + burst
    if (burstTimer.current > 0) {
      burstTimer.current = Math.max(0, burstTimer.current - dt)
    }
    const burstBoost = burstTimer.current > 0 ? 1.65 : 1
    steamRefs.current.forEach((p, idx) => {
      if (!p) return
      const cycle = ((t * 0.55 * burstBoost + idx * 0.33) % 1)
      p.position.y = 0.34 + cycle * (0.48 * burstBoost)
      p.position.x = Math.sin(t * 1.8 + idx * 2.1) * 0.032 * (1 + cycle)
      const s = 0.55 + Math.sin(cycle * Math.PI) * 0.85 * (burstTimer.current > 0 ? 1.35 : 1)
      p.scale.setScalar(s)
      p.material.opacity = Math.sin(cycle * Math.PI) * (isDark ? 0.42 : 0.32)
    })

    // 6. Dust motes floating inside lamp light
    if (dustRef.current) {
      const posAttr = dustRef.current.geometry.attributes.position
      for (let i = 0; i < dustSeeds.count; i++) {
        const phase = dustSeeds.phases[i]
        const baseY = dustSeeds.positions[i * 3 + 1]
        posAttr.array[i * 3 + 1] = baseY + Math.sin(t * 0.65 + phase) * 0.06
        posAttr.array[i * 3] = dustSeeds.positions[i * 3] + Math.cos(t * 0.45 + phase) * 0.03
      }
      posAttr.needsUpdate = true
      dustRef.current.material.opacity = lampOn ? (isDark ? 0.58 : 0.2) : 0
    }

    // 7. Laptop typing loop
    const ts = typingState.current
    ts.blinkAcc += dt
    if (ts.blinkAcc >= 0.48) {
      ts.blinkAcc = 0
      ts.blinkOn = !ts.blinkOn
    }

    if (ts.charCount < FULL_CODE_TEXT.length) {
      ts.acc += dt
      if (ts.acc >= 0.036) {
        ts.acc = 0
        ts.charCount += 1
      }
    } else {
      ts.pauseAcc += dt
      if (ts.pauseAcc >= 2.2) {
        ts.pauseAcc = 0
        ts.charCount = 14
      }
    }

    const paintKey = `${ts.charCount}_${ts.blinkOn}_${isDark}`
    if (paintKey !== ts.lastPaintedKey && screenResRef.current) {
      ts.lastPaintedKey = paintKey
      const { canvas, ctx, tex } = screenResRef.current
      paintLaptopScreen(ctx, canvas.width, canvas.height, ts.charCount, ts.blinkOn, isDark)
      tex.needsUpdate = true
    }

    // 8. Camera idle drift + slide-to-start dolly into laptop
    if (dollyActive) {
      dollyProgress.current = Math.min(1, dollyProgress.current + dt * 2.1)
    } else {
      dollyProgress.current = Math.max(0, dollyProgress.current - dt * 2.5)
    }

    const dEase = 1 - Math.pow(1 - dollyProgress.current, 3)
    const driftX = Math.sin(t * 0.28) * 0.1 + pointerTarget.current.x * 0.14
    const driftY = Math.cos(t * 0.22) * 0.05 + pointerTarget.current.y * 0.08

    const basePosX = 0.25 + driftX
    const basePosY = 1.92 + driftY
    const basePosZ = 4.35

    state.camera.position.set(
      THREE.MathUtils.lerp(basePosX, 0.02, dEase),
      THREE.MathUtils.lerp(basePosY, 0.72, dEase),
      THREE.MathUtils.lerp(basePosZ, 1.45, dEase)
    )
    state.camera.lookAt(
      THREE.MathUtils.lerp(0.05, 0.02, dEase),
      THREE.MathUtils.lerp(0.55, 0.56, dEase),
      THREE.MathUtils.lerp(-0.15, -0.35, dEase)
    )
  })

  const wallColor = isDark ? '#0E1424' : '#EDF1FA'
  const deskWoodColor = isDark ? '#4E392C' : '#B98A63'
  const deskTrimColor = isDark ? '#35261D' : '#8D6442'
  const shelfWoodColor = isDark ? '#423127' : '#A67852'
  const metalColor = isDark ? '#1D2742' : '#33415C'
  const laptopBodyColor = isDark ? '#1B243B' : '#D5DCEB'

  return (
    <>
      <ambientLight ref={ambientLightRef} intensity={isDark ? 0.42 : 1.05} color={isDark ? '#DCE5FA' : '#FFFFFF'} />
      <directionalLight
        ref={keyLightRef}
        position={[3.8, 5.2, 3.6]}
        intensity={isDark ? 0.72 : 1.35}
        color={isDark ? '#C3D3F8' : '#FFF7F0'}
        castShadow
        shadow-mapSize={[1024, 1024]}
      />
      {/* Soft blue rim from screen */}
      <pointLight
        ref={screenPointLightRef}
        position={[0.02, 0.78, 0.02]}
        intensity={isDark ? 1.15 : 0.32}
        distance={3.6}
        color="#6B8CFF"
      />
      {/* Warm coral-amber lamp glow */}
      <pointLight
        ref={lampPointLightRef}
        position={[-0.95, 1.12, -0.15]}
        intensity={lampOn ? (isDark ? 3.8 : 1.55) : 0}
        distance={4.8}
        decay={1.8}
        color="#FF8466"
      />

      <group ref={rootRef} position={[0.08, -0.34, 0]}>
        {/* Back Wall */}
        <mesh position={[0.2, 1.6, -1.65]} receiveShadow>
          <planeGeometry args={[10, 6]} />
          <meshStandardMaterial color={wallColor} roughness={0.95} />
        </mesh>

        {/* Wall Shelf + Shelf Books + Wall Sticky Notes */}
        <group ref={shelfRef} position={[0.28, 1.82, -1.35]}>
          <RoundedBox args={[2.5, 0.08, 0.44]} radius={0.02} castShadow receiveShadow>
            <meshStandardMaterial color={shelfWoodColor} roughness={0.78} />
          </RoundedBox>
          {/* Shelf brackets */}
          <mesh position={[-0.95, -0.1, -0.05]}>
            <boxGeometry args={[0.06, 0.14, 0.3]} />
            <meshStandardMaterial color={metalColor} roughness={0.5} />
          </mesh>
          <mesh position={[0.95, -0.1, -0.05]}>
            <boxGeometry args={[0.06, 0.14, 0.3]} />
            <meshStandardMaterial color={metalColor} roughness={0.5} />
          </mesh>

          {/* Books on Shelf */}
          <RoundedBox args={[0.11, 0.42, 0.28]} radius={0.015} position={[-0.78, 0.25, 0]} castShadow>
            <meshStandardMaterial color="#2553E6" roughness={0.65} />
          </RoundedBox>
          <RoundedBox args={[0.09, 0.36, 0.26]} radius={0.015} position={[-0.66, 0.22, 0]} castShadow>
            <meshStandardMaterial color="#EDF1FA" roughness={0.75} />
          </RoundedBox>
          <RoundedBox args={[0.1, 0.44, 0.28]} radius={0.015} position={[-0.54, 0.26, 0]} castShadow>
            <meshStandardMaterial color="#FF6B4A" roughness={0.65} />
          </RoundedBox>
          <RoundedBox
            args={[0.1, 0.39, 0.26]}
            radius={0.015}
            position={[-0.39, 0.23, 0]}
            rotation={[0, 0, -0.18]}
            castShadow
          >
            <meshStandardMaterial color="#1D2742" roughness={0.7} />
          </RoundedBox>

          {/* Mini succulent on shelf */}
          <mesh position={[0.68, 0.12, 0.02]} castShadow>
            <cylinderGeometry args={[0.11, 0.085, 0.18, 16]} />
            <meshStandardMaterial color="#DDE3EF" roughness={0.8} />
          </mesh>
          <mesh position={[0.68, 0.24, 0.02]} castShadow>
            <sphereGeometry args={[0.1, 14, 14]} />
            <meshStandardMaterial color="#2E7D6F" roughness={0.7} />
          </mesh>
        </group>

        {/* Sticky Notes on Back Wall ("Django", "RBAC") */}
        <mesh position={[-1.08, 1.38, -1.62]} rotation={[0, 0, 0.07]}>
          <planeGeometry args={[0.32, 0.32]} />
          <meshBasicMaterial map={textures.noteDjango} />
        </mesh>
        <mesh position={[-0.68, 1.24, -1.62]} rotation={[0, 0, -0.08]}>
          <planeGeometry args={[0.3, 0.3]} />
          <meshBasicMaterial map={textures.noteRbac} />
        </mesh>

        {/* Wooden Desk Top */}
        <RoundedBox args={[3.9, 0.1, 1.85]} radius={0.03} position={[0, 0, -0.06]} receiveShadow castShadow>
          <meshStandardMaterial color={deskWoodColor} roughness={0.65} metalness={0.05} />
        </RoundedBox>
        {/* Desk Front Apron / Legs */}
        <mesh position={[-1.68, -0.6, -0.06]}>
          <boxGeometry args={[0.1, 1.15, 1.5]} />
          <meshStandardMaterial color={deskTrimColor} roughness={0.75} />
        </mesh>
        <mesh position={[1.68, -0.6, -0.06]}>
          <boxGeometry args={[0.1, 1.15, 1.5]} />
          <meshStandardMaterial color={deskTrimColor} roughness={0.75} />
        </mesh>
        {/* Desk Mat */}
        <RoundedBox args={[1.65, 0.012, 0.92]} radius={0.006} position={[0.04, 0.055, 0.14]} receiveShadow>
          <meshStandardMaterial color={isDark ? '#171E26' : '#E2E7EE'} roughness={0.92} />
        </RoundedBox>

        {/* OPEN LAPTOP (Clickable -> Projects) */}
        <group
          ref={laptopRef}
          position={[0.02, 0.05, 0.02]}
          onClick={(e) => {
            e.stopPropagation()
            onClickLaptop?.()
          }}
          onPointerOver={(e) => {
            e.stopPropagation()
            handleHover('laptop', 'Projects')
          }}
          onPointerOut={(e) => {
            e.stopPropagation()
            handleHover(null, null)
          }}
        >
          {/* Base */}
          <RoundedBox args={[1.18, 0.036, 0.78]} radius={0.015} position={[0, 0.02, 0.08]} castShadow receiveShadow>
            <meshStandardMaterial
              color={laptopBodyColor}
              roughness={0.38}
              metalness={0.45}
              emissive={hoveredId === 'laptop' ? '#6B8CFF' : '#000000'}
              emissiveIntensity={hoveredId === 'laptop' ? 0.25 : 0}
            />
          </RoundedBox>
          {/* Keyboard plate */}
          <RoundedBox args={[1.02, 0.01, 0.36]} radius={0.004} position={[0, 0.04, -0.04]}>
            <meshStandardMaterial color={isDark ? '#111829' : '#26304A'} roughness={0.75} />
          </RoundedBox>
          {/* Trackpad */}
          <RoundedBox args={[0.34, 0.008, 0.2]} radius={0.004} position={[0, 0.04, 0.27]}>
            <meshStandardMaterial color={isDark ? '#26304A' : '#BDC7DF'} roughness={0.45} />
          </RoundedBox>

          {/* Lid / Display hinged at back */}
          <group position={[0, 0.04, -0.3]} rotation={[-0.22, 0, 0]}>
            <RoundedBox args={[1.18, 0.78, 0.032]} radius={0.015} position={[0, 0.39, 0]} castShadow>
              <meshStandardMaterial
                color={laptopBodyColor}
                roughness={0.35}
                metalness={0.45}
                emissive={hoveredId === 'laptop' ? '#6B8CFF' : '#000000'}
                emissiveIntensity={hoveredId === 'laptop' ? 0.22 : 0}
              />
            </RoundedBox>
            {/* Code Display Plane */}
            <mesh position={[0, 0.39, 0.018]}>
              <planeGeometry args={[1.08, 0.68]} />
              <meshBasicMaterial ref={screenMatRef} toneMapped={false} />
            </mesh>
            {/* Sticky Note on Laptop Corner ("REST APIs") */}
            <mesh position={[0.45, 0.64, 0.022]} rotation={[0, 0, -0.1]}>
              <planeGeometry args={[0.2, 0.2]} />
              <meshBasicMaterial map={textures.noteRest} />
            </mesh>
          </group>
        </group>

        {/* DESK LAMP (Clickable -> Toggle lamp) */}
        <group
          ref={lampRef}
          position={[-1.25, 0.05, -0.25]}
          onClick={(e) => {
            e.stopPropagation()
            onClickLamp?.()
          }}
          onPointerOver={(e) => {
            e.stopPropagation()
            handleHover('lamp', lampOn ? 'Lamp: On' : 'Lamp: Off')
          }}
          onPointerOut={(e) => {
            e.stopPropagation()
            handleHover(null, null)
          }}
        >
          {/* Weighted Base */}
          <mesh position={[0, 0.03, 0]} castShadow>
            <cylinderGeometry args={[0.22, 0.25, 0.06, 24]} />
            <meshStandardMaterial
              color={metalColor}
              roughness={0.4}
              metalness={0.5}
              emissive={hoveredId === 'lamp' ? '#FF8466' : '#000000'}
              emissiveIntensity={hoveredId === 'lamp' ? 0.35 : 0}
            />
          </mesh>
          {/* Lower Arm */}
          <mesh position={[-0.08, 0.36, -0.04]} rotation={[0.12, 0, 0.22]} castShadow>
            <cylinderGeometry args={[0.024, 0.028, 0.68, 12]} />
            <meshStandardMaterial color={metalColor} roughness={0.4} metalness={0.6} />
          </mesh>
          {/* Joint */}
          <mesh position={[-0.16, 0.69, -0.08]} castShadow>
            <sphereGeometry args={[0.045, 14, 14]} />
            <meshStandardMaterial color="#FF6B4A" roughness={0.35} metalness={0.4} />
          </mesh>
          {/* Upper Arm */}
          <mesh position={[0.05, 0.92, 0]} rotation={[0.05, 0, -0.78]} castShadow>
            <cylinderGeometry args={[0.022, 0.024, 0.56, 12]} />
            <meshStandardMaterial color={metalColor} roughness={0.4} metalness={0.6} />
          </mesh>
          {/* Shade */}
          <group position={[0.28, 1.08, 0.04]} rotation={[0.1, 0, -0.45]}>
            <mesh castShadow>
              <coneGeometry args={[0.22, 0.26, 24, 1, false]} />
              <meshStandardMaterial
                color={isDark ? '#1A2442' : '#2553E6'}
                roughness={0.42}
                metalness={0.25}
                emissive={hoveredId === 'lamp' ? '#FF8466' : '#000000'}
                emissiveIntensity={hoveredId === 'lamp' ? 0.3 : 0}
              />
            </mesh>
            {/* Glowing Bulb */}
            <mesh position={[0, -0.1, 0]}>
              <sphereGeometry args={[0.068, 16, 16]} />
              <meshStandardMaterial
                ref={bulbMatRef}
                color="#FFD9CF"
                emissive="#FF8466"
                emissiveIntensity={lampOn ? (isDark ? 2.4 : 1.35) : 0.08}
                toneMapped={false}
              />
            </mesh>
            {/* Soft Volumetric Cone */}
            <mesh ref={lampShadeGlowRef} position={[0, -0.45, 0]}>
              <coneGeometry args={[0.56, 0.78, 24, 1, true]} />
              <meshBasicMaterial
                color="#FF8466"
                transparent
                opacity={lampOn ? (isDark ? 0.22 : 0.08) : 0}
                side={THREE.DoubleSide}
                depthWrite={false}
              />
            </mesh>
          </group>
        </group>

        {/* MUG WITH RISING STEAM (Clickable -> Steam Puff) */}
        <group
          ref={mugRef}
          position={[0.92, 0.05, 0.24]}
          onClick={(e) => {
            e.stopPropagation()
            onClickMug?.()
          }}
          onPointerOver={(e) => {
            e.stopPropagation()
            handleHover('mug', 'Warm Mug')
          }}
          onPointerOut={(e) => {
            e.stopPropagation()
            handleHover(null, null)
          }}
        >
          {/* Cup body */}
          <mesh position={[0, 0.13, 0]} castShadow>
            <cylinderGeometry args={[0.12, 0.1, 0.25, 20]} />
            <meshStandardMaterial
              color="#F6F8FC"
              roughness={0.35}
              emissive={hoveredId === 'mug' ? '#FF8466' : '#000000'}
              emissiveIntensity={hoveredId === 'mug' ? 0.25 : 0}
            />
          </mesh>
          {/* Coffee liquid surface */}
          <mesh position={[0, 0.24, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <circleGeometry args={[0.105, 20]} />
            <meshStandardMaterial color="#6F3D24" roughness={0.22} />
          </mesh>
          {/* Mug handle */}
          <mesh position={[0.125, 0.13, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
            <torusGeometry args={[0.065, 0.018, 10, 20, Math.PI]} />
            <meshStandardMaterial color="#FF6B4A" roughness={0.35} />
          </mesh>
          {/* Steam puffs */}
          {[0, 1, 2].map((i) => (
            <mesh
              key={i}
              ref={(el) => {
                steamRefs.current[i] = el
              }}
              position={[0, 0.35 + i * 0.14, 0]}
            >
              <sphereGeometry args={[0.042, 10, 10]} />
              <meshBasicMaterial color="#EDF1FA" transparent opacity={0.32} depthWrite={false} />
            </mesh>
          ))}
        </group>

        {/* STACK OF 3 BOOKS */}
        <group position={[1.22, 0.05, -0.3]}>
          {/* Book 1 bottom */}
          <RoundedBox args={[0.64, 0.085, 0.46]} radius={0.015} position={[0, 0.042, 0]} rotation={[0, 0.06, 0]} castShadow>
            <meshStandardMaterial color="#1D2742" roughness={0.75} />
          </RoundedBox>
          {/* Book 2 middle */}
          <RoundedBox args={[0.6, 0.08, 0.44]} radius={0.015} position={[-0.01, 0.125, 0.01]} rotation={[0, -0.05, 0]} castShadow>
            <meshStandardMaterial color="#FF6B4A" roughness={0.68} />
          </RoundedBox>
          {/* Book 3 top */}
          <RoundedBox args={[0.58, 0.075, 0.42]} radius={0.015} position={[0.01, 0.203, -0.01]} rotation={[0, 0.04, 0]} castShadow>
            <meshStandardMaterial color="#DDE3EF" roughness={0.78} />
          </RoundedBox>
        </group>

        {/* SPECIAL HARDCOVER "SKILLS" BOOK (Clickable -> Skills Book Modal) */}
        <group
          ref={skillsBookRef}
          position={[1.22, 0.31, -0.3]}
          rotation={[0, -0.22, 0]}
          onClick={(e) => {
            e.stopPropagation()
            onClickSkills?.()
          }}
          onPointerOver={(e) => {
            e.stopPropagation()
            handleHover('skills', 'Open Skills Book')
          }}
          onPointerOut={(e) => {
            e.stopPropagation()
            handleHover(null, null)
          }}
        >
          {/* Book block */}
          <RoundedBox args={[0.56, 0.095, 0.42]} radius={0.014} castShadow>
            <meshStandardMaterial
              color="#2553E6"
              roughness={0.5}
              emissive={hoveredId === 'skills' ? '#6B8CFF' : '#000000'}
              emissiveIntensity={hoveredId === 'skills' ? 0.35 : 0}
            />
          </RoundedBox>
          {/* Cover artwork */}
          <mesh position={[0, 0.049, 0]} rotation={[-Math.PI / 2, 0, Math.PI / 2]}>
            <planeGeometry args={[0.4, 0.54]} />
            <meshStandardMaterial map={textures.skillsCover} roughness={0.55} />
          </mesh>
          {/* Page edge */}
          <mesh position={[0, 0, 0.205]}>
            <boxGeometry args={[0.53, 0.07, 0.015]} />
            <meshStandardMaterial color="#EDF1FA" roughness={0.85} />
          </mesh>
        </group>

        {/* POTTED PLANT */}
        <group ref={plantGroupRef} position={[-1.42, 0.05, 0.36]}>
          {/* Ceramic/Terracotta Pot */}
          <mesh position={[0, 0.14, 0]} castShadow>
            <cylinderGeometry args={[0.16, 0.12, 0.28, 18]} />
            <meshStandardMaterial color="#E06346" roughness={0.82} />
          </mesh>
          {/* Soil */}
          <mesh position={[0, 0.27, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <circleGeometry args={[0.145, 16]} />
            <meshStandardMaterial color="#2C2320" roughness={0.95} />
          </mesh>
          {/* Swaying Leaves */}
          {[
            { pos: [0, 0.4, 0], rot: [0.2, 0, 0.3], h: 0.32, color: '#2F8A7B' },
            { pos: [-0.06, 0.38, 0.04], rot: [-0.25, 0.4, 0.5], h: 0.28, color: '#3FA493' },
            { pos: [0.06, 0.39, -0.04], rot: [0.3, -0.5, -0.45], h: 0.3, color: '#236F63' },
            { pos: [0.02, 0.43, 0.05], rot: [-0.15, 0.1, -0.25], h: 0.34, color: '#4AB8A6' },
          ].map((leaf, idx) => (
            <group
              key={idx}
              ref={(el) => {
                plantLeafRefs.current[idx] = el
              }}
              position={leaf.pos}
              rotation={leaf.rot}
            >
              <mesh scale={[0.45, 1.35, 0.16]} castShadow>
                <sphereGeometry args={[0.11, 10, 10]} />
                <meshStandardMaterial color={leaf.color} roughness={0.65} />
              </mesh>
            </group>
          ))}
        </group>

        {/* FLOATING DUST PARTICLES IN LAMP LIGHT */}
        <points ref={dustRef}>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              args={[dustSeeds.positions, 3]}
            />
          </bufferGeometry>
          <pointsMaterial
            color="#FFE0B5"
            size={0.03}
            transparent
            opacity={lampOn ? (isDark ? 0.58 : 0.2) : 0}
            sizeAttenuation
            depthWrite={false}
          />
        </points>

        <ContactShadows
          position={[0, 0.051, 0]}
          opacity={isDark ? 0.48 : 0.28}
          scale={5}
          blur={1.8}
          far={1.5}
          color={isDark ? '#02060A' : '#1E242E'}
        />
      </group>
    </>
  )
}

export default function DeveloperDesk3D({
  isDark,
  lampOn,
  introDone,
  dollyActive,
  steamBurstCount,
  paused = false,
  onClickLaptop,
  onClickSkills,
  onClickLamp,
  onClickMug,
  onHoverChange,
}) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      frameloop={paused ? 'never' : 'always'}
      shadows={{ type: THREE.PCFShadowMap }}
      camera={{ position: [0.25, 1.92, 4.35], fov: 36, near: 0.1, far: 30 }}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      }}
      style={{ width: '100%', height: '100%', background: 'transparent' }}
    >
      <DeskSceneContent
        isDark={isDark}
        lampOn={lampOn}
        introDone={introDone}
        dollyActive={dollyActive}
        steamBurstCount={steamBurstCount}
        onClickLaptop={onClickLaptop}
        onClickSkills={onClickSkills}
        onClickLamp={onClickLamp}
        onClickMug={onClickMug}
        onHoverChange={onHoverChange}
      />
    </Canvas>
  )
}
