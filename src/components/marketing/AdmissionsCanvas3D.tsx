'use client'

import React, { useEffect, useRef } from 'react'
import * as THREE from 'three'

/**
 * Interactive 3D Admissions Node Matrix
 * Subtly represents interconnected student enquiries, trial demo classes, and admissions conversions.
 * Responds gently to mouse/touch movements without heavy GPU draw.
 */
export default function AdmissionsCanvas3D() {
  const mountRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const mount = mountRef.current
    if (!mount) return

    // Scene setup
    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(50, mount.clientWidth / mount.clientHeight, 0.1, 1000)
    camera.position.z = 45

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'low-power' })
    renderer.setSize(mount.clientWidth, mount.clientHeight)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    mount.appendChild(renderer.domElement)

    // Particles / Node network
    const nodeCount = 48
    const geometry = new THREE.BufferGeometry()
    const positions = new Float32Array(nodeCount * 3)
    const originalPositions = new Float32Array(nodeCount * 3)

    for (let i = 0; i < nodeCount; i++) {
      const x = (Math.random() - 0.5) * 50
      const y = (Math.random() - 0.5) * 30
      const z = (Math.random() - 0.5) * 20
      positions[i * 3] = x
      positions[i * 3 + 1] = y
      positions[i * 3 + 2] = z
      originalPositions[i * 3] = x
      originalPositions[i * 3 + 1] = y
      originalPositions[i * 3 + 2] = z
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))

    // Node Material (Indigo/Cyan glowing nodes)
    const pMaterial = new THREE.PointsMaterial({
      color: 0x6366f1,
      size: 1.4,
      transparent: true,
      opacity: 0.85,
    })
    const pointCloud = new THREE.Points(geometry, pMaterial)
    scene.add(pointCloud)

    // Connecting Lines Material
    const lineMaterial = new THREE.LineBasicMaterial({
      color: 0x4f46e5,
      transparent: true,
      opacity: 0.22,
    })

    const lineIndices: number[] = []
    for (let i = 0; i < nodeCount; i++) {
      for (let j = i + 1; j < nodeCount; j++) {
        const dx = originalPositions[i * 3] - originalPositions[j * 3]
        const dy = originalPositions[i * 3 + 1] - originalPositions[j * 3 + 1]
        const dz = originalPositions[i * 3 + 2] - originalPositions[j * 3 + 2]
        const dist = Math.sqrt(dx * dx + dy * dy + dz * dz)
        if (dist < 12) {
          lineIndices.push(i, j)
        }
      }
    }

    const lineGeo = new THREE.BufferGeometry()
    lineGeo.setAttribute('position', geometry.getAttribute('position'))
    lineGeo.setIndex(lineIndices)
    const lines = new THREE.LineSegments(lineGeo, lineMaterial)
    scene.add(lines)

    // Mouse Interaction
    let mouseX = 0
    let mouseY = 0
    let targetX = 0
    let targetY = 0

    const onMouseMove = (event: MouseEvent) => {
      const rect = mount.getBoundingClientRect()
      mouseX = ((event.clientX - rect.left) / rect.width) * 2 - 1
      mouseY = -((event.clientY - rect.top) / rect.height) * 2 + 1
    }

    window.addEventListener('mousemove', onMouseMove, { passive: true })

    // Animation Loop
    let animationFrameId: number
    let clock = new THREE.Clock()

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate)
      const elapsedTime = clock.getElapsedTime()

      targetX += (mouseX - targetX) * 0.05
      targetY += (mouseY - targetY) * 0.05

      pointCloud.rotation.y = elapsedTime * 0.04 + targetX * 0.15
      pointCloud.rotation.x = Math.sin(elapsedTime * 0.03) * 0.05 + targetY * 0.1
      lines.rotation.y = pointCloud.rotation.y
      lines.rotation.x = pointCloud.rotation.x

      renderer.render(scene, camera)
    }

    animate()

    // Resize handler
    const onResize = () => {
      if (!mount) return
      camera.aspect = mount.clientWidth / mount.clientHeight
      camera.updateProjectionMatrix()
      renderer.setSize(mount.clientWidth, mount.clientHeight)
    }
    window.addEventListener('resize', onResize)

    return () => {
      cancelAnimationFrame(animationFrameId)
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('resize', onResize)
      if (mount && renderer.domElement) {
        mount.removeChild(renderer.domElement)
      }
      geometry.dispose()
      pMaterial.dispose()
      lineGeo.dispose()
      lineMaterial.dispose()
      renderer.dispose()
    }
  }, [])

  return (
    <div
      ref={mountRef}
      className="absolute inset-0 pointer-events-none opacity-40 dark:opacity-60 overflow-hidden"
      aria-hidden="true"
    />
  )
}
