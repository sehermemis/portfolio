'use client'

import { useEffect, useRef } from 'react'

type Star = { x: number; y: number; radius: number; phase: number; speed: number }

export function Starfield() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const context = canvas?.getContext('2d')
    if (!canvas || !context) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let width = 0
    let height = 0
    let frame = 0
    let tick = 0
    let pointer = { x: -1000, y: -1000 }
    let stars: Star[] = []

    const resize = () => {
      const scale = Math.min(window.devicePixelRatio || 1, 1.5)
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = width * scale
      canvas.height = height * scale
      context.setTransform(scale, 0, 0, scale, 0, 0)
      const count = Math.min(76, Math.floor((width * height) / 11500))
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 1.1 + 0.35,
        phase: Math.random() * Math.PI * 2,
        speed: (Math.random() * 0.18 + 0.025) * (Math.random() > 0.5 ? 1 : -1),
      }))
      paint()
    }

    const paint = () => {
      context.clearRect(0, 0, width, height)
      tick += 0.012
      stars.forEach((star, index) => {
        const alpha = 0.28 + (Math.sin(tick + star.phase) + 1) * 0.22
        context.fillStyle = `rgba(232, 237, 245, ${alpha})`
        context.beginPath()
        context.arc(star.x, star.y, star.radius, 0, Math.PI * 2)
        context.fill()

        for (let next = index + 1; next < stars.length; next += 1) {
          const other = stars[next]
          const dx = star.x - other.x
          const dy = star.y - other.y
          const distance = Math.hypot(dx, dy)
          if (distance < 104) {
            context.strokeStyle = `rgba(231, 188, 104, ${(1 - distance / 104) * 0.15})`
            context.lineWidth = 0.65
            context.beginPath()
            context.moveTo(star.x, star.y)
            context.lineTo(other.x, other.y)
            context.stroke()
          }
        }

        const distanceToPointer = Math.hypot(star.x - pointer.x, star.y - pointer.y)
        if (distanceToPointer < 126) {
          context.strokeStyle = `rgba(104, 214, 199, ${(1 - distanceToPointer / 126) * 0.22})`
          context.lineWidth = 0.7
          context.beginPath()
          context.moveTo(star.x, star.y)
          context.lineTo(pointer.x, pointer.y)
          context.stroke()
        }
      })
      if (!reducedMotion) frame = window.requestAnimationFrame(paint)
    }

    const trackPointer = (event: PointerEvent) => {
      pointer = { x: event.clientX, y: event.clientY }
    }

    window.addEventListener('resize', resize)
    window.addEventListener('pointermove', trackPointer, { passive: true })
    resize()
    if (!reducedMotion) frame = window.requestAnimationFrame(paint)

    return () => {
      window.cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', trackPointer)
    }
  }, [])

  return <canvas ref={canvasRef} className="starfield" aria-hidden="true" />
}
