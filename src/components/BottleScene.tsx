import { useEffect, useRef } from 'react'
import * as THREE from 'three'

/**
 * Procedural flacon: extruded smoked-glass body, brass cap with an engraved
 * band, an etched vellum label and a soft window environment for reflections.
 * Lazy-loaded; the page still works without it.
 */

function roundedRect(w: number, h: number, r: number) {
  const shape = new THREE.Shape()
  const x = -w / 2
  const y = -h / 2
  shape.moveTo(x + r, y)
  shape.lineTo(x + w - r, y)
  shape.quadraticCurveTo(x + w, y, x + w, y + r)
  shape.lineTo(x + w, y + h - r)
  shape.quadraticCurveTo(x + w, y + h, x + w - r, y + h)
  shape.lineTo(x + r, y + h)
  shape.quadraticCurveTo(x, y + h, x, y + h - r)
  shape.lineTo(x, y + r)
  shape.quadraticCurveTo(x, y, x + r, y)
  return shape
}

function environmentTexture() {
  const canvas = document.createElement('canvas')
  canvas.width = 512
  canvas.height = 256
  const ctx = canvas.getContext('2d')!
  const base = ctx.createLinearGradient(0, 0, 0, 256)
  base.addColorStop(0, '#191521')
  base.addColorStop(0.55, '#0b090d')
  base.addColorStop(1, '#2a2028')
  ctx.fillStyle = base
  ctx.fillRect(0, 0, 512, 256)

  const windowLight = ctx.createLinearGradient(118, 0, 214, 0)
  windowLight.addColorStop(0, 'rgba(255,246,228,0)')
  windowLight.addColorStop(0.5, 'rgba(255,246,228,0.92)')
  windowLight.addColorStop(1, 'rgba(255,246,228,0)')
  ctx.fillStyle = windowLight
  ctx.fillRect(118, 34, 96, 158)

  const warm = ctx.createRadialGradient(320, 208, 8, 320, 208, 150)
  warm.addColorStop(0, 'rgba(180,154,114,0.55)')
  warm.addColorStop(1, 'rgba(180,154,114,0)')
  ctx.fillStyle = warm
  ctx.fillRect(0, 0, 512, 256)

  const texture = new THREE.CanvasTexture(canvas)
  texture.mapping = THREE.EquirectangularReflectionMapping
  texture.colorSpace = THREE.SRGBColorSpace
  return texture
}

function capTexture() {
  const canvas = document.createElement('canvas')
  canvas.width = 1024
  canvas.height = 256
  const ctx = canvas.getContext('2d')!
  ctx.fillStyle = '#7c7c7c'
  ctx.fillRect(0, 0, 1024, 256)
  ctx.strokeStyle = '#e8e8e8'
  ctx.lineWidth = 3
  for (let band = 0; band < 4; band++) {
    const x = band * 256 + 128
    ctx.strokeRect(x - 92, 44, 184, 168)
    ctx.strokeRect(x - 84, 52, 168, 152)
    ctx.beginPath()
    ctx.arc(x, 128, 40, 0, Math.PI * 2)
    ctx.stroke()
    // a small engraved E inside each cartouche
    ctx.beginPath()
    ctx.moveTo(x - 14, 108)
    ctx.lineTo(x - 14, 148)
    ctx.moveTo(x - 14, 108)
    ctx.lineTo(x + 16, 108)
    ctx.moveTo(x - 14, 128)
    ctx.lineTo(x + 8, 128)
    ctx.moveTo(x - 14, 148)
    ctx.lineTo(x + 18, 148)
    ctx.stroke()
    // filigree flourishes
    for (let i = 0; i < 2; i++) {
      const dir = i === 0 ? -1 : 1
      ctx.beginPath()
      ctx.moveTo(x + dir * 34, 78)
      ctx.bezierCurveTo(x + dir * 66, 96, x + dir * 58, 118, x + dir * 80, 128)
      ctx.stroke()
    }
  }
  const texture = new THREE.CanvasTexture(canvas)
  texture.wrapS = THREE.RepeatWrapping
  texture.colorSpace = THREE.SRGBColorSpace
  return texture
}

function labelTexture() {
  const canvas = document.createElement('canvas')
  canvas.width = 768
  canvas.height = 512
  const ctx = canvas.getContext('2d')!
  ctx.clearRect(0, 0, 768, 512)
  ctx.fillStyle = 'rgba(216,208,194,0.95)'
  ctx.fillRect(18, 18, 732, 476)
  ctx.strokeStyle = 'rgba(20,17,22,0.5)'
  ctx.lineWidth = 3
  ctx.strokeRect(18, 18, 732, 476)
  ctx.strokeStyle = 'rgba(20,17,22,0.28)'
  ctx.lineWidth = 1.5
  ctx.strokeRect(32, 32, 704, 448)

  ctx.fillStyle = 'rgba(20,17,22,0.9)'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'

  // engraved house mark above the wordmark
  const ax = 384
  ctx.strokeStyle = 'rgba(20,17,22,0.85)'
  ctx.lineWidth = 2
  ctx.beginPath()
  ctx.moveTo(ax - 26, 148)
  ctx.lineTo(ax - 26, 112)
  ctx.quadraticCurveTo(ax - 26, 64, ax, 58)
  ctx.quadraticCurveTo(ax + 26, 64, ax + 26, 112)
  ctx.lineTo(ax + 26, 148)
  ctx.stroke()
  ctx.beginPath()
  ctx.moveTo(ax - 8, 138)
  ctx.lineTo(ax - 8, 84)
  ctx.moveTo(ax - 8, 86)
  ctx.lineTo(ax + 12, 86)
  ctx.moveTo(ax - 8, 111)
  ctx.lineTo(ax + 7, 111)
  ctx.moveTo(ax - 8, 136)
  ctx.lineTo(ax + 14, 136)
  ctx.stroke()

  const word = 'EREMOIR'
  ctx.font = '500 46px "Cormorant Garamond", Georgia, serif'
  const letters = [...word]
  const spacing = 20
  const total = letters.reduce((sum, letter) => sum + ctx.measureText(letter).width + spacing, 0) - spacing
  let x = (768 - total) / 2
  for (const letter of letters) {
    ctx.fillText(letter, x + ctx.measureText(letter).width / 2, 236)
    x += ctx.measureText(letter).width + spacing
  }

  ctx.fillRect(268, 274, 232, 2)
  ctx.font = '400 19px "DM Mono", ui-monospace, monospace'
  ctx.fillStyle = 'rgba(20,17,22,0.72)'
  ctx.fillText('AN ARCHIVE OF WHAT REMAINS', 384, 322)
  ctx.fillText('VISUAL PROTOTYPE — NOT FOR SALE', 384, 362)

  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  texture.anisotropy = 4
  return texture
}

export default function BottleScene({ onFail }: { onFail: () => void }) {
  const hostRef = useRef<HTMLDivElement>(null)
  const failRef = useRef(onFail)
  failRef.current = onFail

  useEffect(() => {
    const host = hostRef.current
    if (!host) return

    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: window.innerWidth > 720,
        alpha: true,
        powerPreference: 'high-performance',
      })
    } catch {
      failRef.current()
      return
    }

    const isSmall = window.innerWidth < 720
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isSmall ? 1.5 : 2))
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.12
    renderer.setClearColor(0x000000, 0)
    host.appendChild(renderer.domElement)
    renderer.domElement.className = 'bottle__canvas'

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 40)
    camera.position.set(0, 0.78, 4.9)
    camera.lookAt(0, 0.05, 0)

    const pmrem = new THREE.PMREMGenerator(renderer)
    const envSource = environmentTexture()
    const env = pmrem.fromEquirectangular(envSource)
    scene.environment = env.texture

    const group = new THREE.Group()
    group.position.y = 0.05
    group.scale.setScalar(1.06)
    scene.add(group)

    // smoked glass body
    const bodyGeometry = new THREE.ExtrudeGeometry(roundedRect(1.16, 1.46, 0.14), {
      depth: 0.56,
      bevelEnabled: true,
      bevelSize: 0.05,
      bevelThickness: 0.05,
      bevelSegments: 4,
      curveSegments: 14,
    })
    bodyGeometry.center()
    const glass = new THREE.MeshPhysicalMaterial({
      color: 0x2b2129,
      metalness: 0.08,
      roughness: 0.06,
      transmission: 0.52,
      thickness: 0.9,
      ior: 1.5,
      clearcoat: 0.85,
      clearcoatRoughness: 0.05,
      envMapIntensity: 1.9,
      attenuationColor: new THREE.Color(0x3a1c26),
      attenuationDistance: 2.2,
      transparent: true,
      opacity: 0.93,
    })
    const body = new THREE.Mesh(bodyGeometry, glass)
    group.add(body)

    // the scent that does not exist yet — a shadow of wine inside the glass
    const liquidGeometry = new THREE.ExtrudeGeometry(roundedRect(0.99, 0.9, 0.1), {
      depth: 0.42,
      bevelEnabled: true,
      bevelSize: 0.03,
      bevelThickness: 0.03,
      bevelSegments: 2,
      curveSegments: 10,
    })
    liquidGeometry.center()
    const liquid = new THREE.Mesh(
      liquidGeometry,
      new THREE.MeshPhysicalMaterial({
        color: 0x4a1d27,
        roughness: 0.1,
        metalness: 0,
        transparent: true,
        opacity: 0.96,
        transmission: 0.35,
        thickness: 0.5,
        emissive: new THREE.Color(0x170409),
        emissiveIntensity: 0.55,
        envMapIntensity: 1.4,
      }),
    )
    liquid.position.y = -0.1
    group.add(liquid)

    // neck and collar
    const brass = new THREE.MeshStandardMaterial({
      color: 0x9a805d,
      metalness: 0.92,
      roughness: 0.32,
      envMapIntensity: 1.1,
    })
    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.135, 0.15, 0.2, 32), brass)
    neck.position.y = 0.8
    group.add(neck)

    const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.175, 0.175, 0.055, 32), brass)
    collar.position.y = 0.9
    group.add(collar)

    // ornate cap
    const capProfile: THREE.Vector2[] = [
      new THREE.Vector2(0.001, 0),
      new THREE.Vector2(0.185, 0),
      new THREE.Vector2(0.196, 0.035),
      new THREE.Vector2(0.205, 0.16),
      new THREE.Vector2(0.198, 0.245),
      new THREE.Vector2(0.152, 0.3),
      new THREE.Vector2(0.09, 0.325),
      new THREE.Vector2(0.001, 0.33),
    ]
    const capTextureMap = capTexture()
    const capMaterial = new THREE.MeshStandardMaterial({
      color: 0xb49a72,
      metalness: 0.88,
      roughness: 0.36,
      roughnessMap: capTextureMap,
      bumpMap: capTextureMap,
      bumpScale: 0.08,
      envMapIntensity: 1.3,
    })
    const cap = new THREE.Mesh(new THREE.LatheGeometry(capProfile, 64), capMaterial)
    cap.position.y = 0.92
    group.add(cap)

    const capBand = new THREE.Mesh(new THREE.TorusGeometry(0.193, 0.013, 10, 48), brass)
    capBand.rotation.x = Math.PI / 2
    capBand.position.y = 0.985
    group.add(capBand)

    const finial = new THREE.Mesh(new THREE.SphereGeometry(0.062, 24, 16), brass)
    finial.position.y = 1.29
    group.add(finial)

    // etched vellum label on the front face
    const labelMap = labelTexture()
    const label = new THREE.Mesh(
      new THREE.PlaneGeometry(0.78, 0.52),
      new THREE.MeshBasicMaterial({
        map: labelMap,
        transparent: true,
        opacity: 0.92,
        depthWrite: false,
        toneMapped: false,
      }),
    )
    label.position.set(0, -0.08, 0.345)
    group.add(label)

    // grounded contact shadow
    const shadowCanvas = document.createElement('canvas')
    shadowCanvas.width = 256
    shadowCanvas.height = 256
    const shadowCtx = shadowCanvas.getContext('2d')!
    const shadowGradient = shadowCtx.createRadialGradient(128, 128, 4, 128, 128, 124)
    shadowGradient.addColorStop(0, 'rgba(0,0,0,0.72)')
    shadowGradient.addColorStop(0.55, 'rgba(0,0,0,0.26)')
    shadowGradient.addColorStop(1, 'rgba(0,0,0,0)')
    shadowCtx.fillStyle = shadowGradient
    shadowCtx.fillRect(0, 0, 256, 256)
    const shadowTexture = new THREE.CanvasTexture(shadowCanvas)
    const shadow = new THREE.Mesh(
      new THREE.PlaneGeometry(2.6, 1.5),
      new THREE.MeshBasicMaterial({ map: shadowTexture, transparent: true, opacity: 0.95, depthWrite: false }),
    )
    shadow.rotation.x = -Math.PI / 2
    shadow.position.y = -0.8
    scene.add(shadow)

    const key = new THREE.DirectionalLight(0xfff2dc, 3.1)
    key.position.set(-2.6, 3.4, 2.6)
    scene.add(key)

    const rim = new THREE.DirectionalLight(0x9db0c9, 1.1)
    rim.position.set(3.2, 1.6, -2.4)
    scene.add(rim)

    const glow = new THREE.PointLight(0xb49a72, 3.2, 9)
    glow.position.set(1.4, -0.8, 2.2)
    scene.add(glow)

    scene.add(new THREE.AmbientLight(0x2a2430, 1.1))

    // responsive sizing
    const resize = () => {
      const rect = host.getBoundingClientRect()
      if (!rect.width || !rect.height) return
      renderer.setSize(rect.width, rect.height, false)
      camera.aspect = rect.width / rect.height
      camera.updateProjectionMatrix()
    }
    const observer = new ResizeObserver(resize)
    observer.observe(host)
    resize()

    // pointer + keyboard rotation
    let targetY = -0.45
    let currentY = -0.45
    let targetX = 0
    let currentX = 0
    let dragging = false
    let lastX = 0
    let lastY = 0
    let velocity = 0
    let visible = true

    const onPointerDown = (event: PointerEvent) => {
      dragging = true
      lastX = event.clientX
      lastY = event.clientY
      host.setPointerCapture(event.pointerId)
      host.classList.add('is-dragging')
    }
    const onPointerMove = (event: PointerEvent) => {
      if (!dragging) return
      const dx = event.clientX - lastX
      const dy = event.clientY - lastY
      lastX = event.clientX
      lastY = event.clientY
      targetY += dx * 0.011
      velocity = THREE.MathUtils.clamp(dx * 0.006, -0.1, 0.1)
      targetX = THREE.MathUtils.clamp(targetX + dy * 0.004, -0.32, 0.32)
    }
    const onPointerUp = (event: PointerEvent) => {
      dragging = false
      host.classList.remove('is-dragging')
      if (host.hasPointerCapture(event.pointerId)) host.releasePointerCapture(event.pointerId)
    }
    const onKeyDown = (event: KeyboardEvent) => {
      const step = 0.24
      if (event.key === 'ArrowLeft') targetY -= step
      else if (event.key === 'ArrowRight') targetY += step
      else if (event.key === 'ArrowUp') targetX = THREE.MathUtils.clamp(targetX - 0.08, -0.32, 0.32)
      else if (event.key === 'ArrowDown') targetX = THREE.MathUtils.clamp(targetX + 0.08, -0.32, 0.32)
      else return
      event.preventDefault()
    }

    host.addEventListener('pointerdown', onPointerDown)
    host.addEventListener('pointermove', onPointerMove)
    host.addEventListener('pointerup', onPointerUp)
    host.addEventListener('pointercancel', onPointerUp)
    host.addEventListener('keydown', onKeyDown)

    const io = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true
      },
      { threshold: 0.05 },
    )
    io.observe(host)

    const clock = new THREE.Clock()
    let frame = 0
    const render = () => {
      frame = requestAnimationFrame(render)
      if (!visible || document.hidden) return
      const delta = Math.min(clock.getDelta(), 0.05)
      if (!dragging) {
        targetY += velocity
        velocity *= 0.93
      }
      targetY += delta * 0.14
      currentY += (targetY - currentY) * 0.09
      currentX += (targetX - currentX) * 0.09
      group.rotation.y = currentY
      group.rotation.x = currentX
      renderer.render(scene, camera)
    }
    render()

    return () => {
      cancelAnimationFrame(frame)
      io.disconnect()
      observer.disconnect()
      host.removeEventListener('pointerdown', onPointerDown)
      host.removeEventListener('pointermove', onPointerMove)
      host.removeEventListener('pointerup', onPointerUp)
      host.removeEventListener('pointercancel', onPointerUp)
      host.removeEventListener('keydown', onKeyDown)
      scene.traverse((object) => {
        const mesh = object as THREE.Mesh
        if (mesh.geometry) mesh.geometry.dispose()
        const material = mesh.material as THREE.Material | THREE.Material[] | undefined
        if (Array.isArray(material)) material.forEach((m) => m.dispose())
        else material?.dispose()
      })
      ;[envSource, capTextureMap, labelMap, shadowTexture].forEach((texture) => texture.dispose())
      env.texture.dispose()
      pmrem.dispose()
      renderer.dispose()
      renderer.domElement.remove()
    }
  }, [])

  return (
    <div
      ref={hostRef}
      className="bottle__host"
      tabIndex={0}
      role="img"
      aria-label="Interactive three-dimensional concept flacon. Use the arrow keys to turn it."
    />
  )
}
