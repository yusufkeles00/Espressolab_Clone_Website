// Ürün görsellerini three.js ile stüdyo ışığında çizer. render.mjs bu dosyayı tarayıcıda çalıştırır.
import * as THREE from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'

const SIZE = 600
const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true })
renderer.setSize(SIZE * 2, SIZE * 2, false)
renderer.toneMapping = THREE.NeutralToneMapping
renderer.toneMappingExposure = 0.74
renderer.shadowMap.enabled = true
renderer.shadowMap.type = THREE.VSMShadowMap
const environment = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), 0.03).texture
const camera = new THREE.PerspectiveCamera(17, 1, 0.1, 100)

// ------------------------------------------------------------ malzemeler
const mat = (color, options = {}) => new THREE.MeshPhysicalMaterial({ color, roughness: 0.55, ...options })
const paper = (color, map) => mat(map ? '#ffffff' : color, { ...(map ? { map } : {}), roughness: 0.82 })
const steel = () => mat('#c9ccd1', { metalness: 1, roughness: 0.24 })
const gold = () => mat('#d8b26a', { metalness: 1, roughness: 0.3 })
const satin = (color) => mat(color, { metalness: 0.35, roughness: 0.38, clearcoat: 0.35, clearcoatRoughness: 0.35 })
const ceramic = (color) => mat(color, { roughness: 0.22, clearcoat: 1, clearcoatRoughness: 0.08 })
const plastic = (color) => mat(color, { roughness: 0.4 })
const glass = () => mat('#dfeaee', { transparent: true, opacity: 0.26, roughness: 0.04, clearcoat: 1, side: THREE.DoubleSide, depthWrite: false })
const coffee = () => mat('#3a1c0e', { roughness: 0.18, clearcoat: 0.8 })
const wood = (color = '#a8713f') => mat(color, { roughness: 0.6 })

const shade = (hex, amount) => `#${new THREE.Color(hex).offsetHSL(0, 0, amount).getHexString()}`
const isLight = (hex) => { const c = new THREE.Color(hex).convertLinearToSRGB(); return c.r * 0.3 + c.g * 0.59 + c.b * 0.11 > 0.68 }
const markColor = (hex) => (isLight(hex) ? '#ae0101' : '#ffffff')

// ------------------------------------------------------------ dokular
const canvasTexture = (w, h, draw) => {
  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  const g = canvas.getContext('2d')
  draw(g, w, h)
  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  texture.anisotropy = 8
  return texture
}
const bean = (g, x, y, r, color, cut) => {
  g.save(); g.translate(x, y); g.rotate(0.49)
  g.fillStyle = color; g.beginPath(); g.ellipse(0, 0, r * 0.68, r, 0, 0, Math.PI * 2); g.fill()
  g.strokeStyle = cut; g.lineWidth = r * 0.17; g.beginPath(); g.moveTo(0, -r); g.bezierCurveTo(r * 0.5, -r * 0.35, -r * 0.5, r * 0.35, 0, r); g.stroke()
  g.restore()
}
const write = (g, value, x, y, size, color, maxWidth, align = 'center') => {
  g.fillStyle = color; g.textAlign = align; g.textBaseline = 'middle'
  let s = size
  do { g.font = `400 ${s}px "Bebas Neue"`; s -= 2 } while (g.measureText(value).width > maxWidth && s > 10)
  g.fillText(value.toLocaleUpperCase('tr'), x, y)
}
const lines = (g, x, y, w, count, color) => { g.fillStyle = color; for (let i = 0; i < count; i++) g.fillRect(x - (w * (1 - i * 0.22)) / 2, y + i * 20, w * (1 - i * 0.22), 6) }

// ------------------------------------------------------------ geometri yardımcıları
const add = (group, geometry, material, [x = 0, y = 0, z = 0] = [], [rx = 0, ry = 0, rz = 0] = []) => {
  const mesh = new THREE.Mesh(geometry, material)
  mesh.position.set(x, y, z); mesh.rotation.set(rx, ry, rz)
  mesh.castShadow = !material.transparent; mesh.receiveShadow = !material.transparent
  group.add(mesh)
  return mesh
}
const lathe = (points, segments = 96) => new THREE.LatheGeometry(points.map(([x, y]) => new THREE.Vector2(x, y)), segments)
const tube = (points, radius) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(...p))), 60, radius, 14)
const cyl = (rTop, rBottom, h, segments = 96) => new THREE.CylinderGeometry(rTop, rBottom, h, segments)
/** Silindirin ön yüzüne oturan şeffaf baskı */
const decal = (group, radius, y, size, draw, radiusTop = radius) => {
  const angle = size / radius
  const geometry = new THREE.CylinderGeometry(radiusTop + 0.004, radius + 0.004, size, 32, 1, true, -angle / 2, angle)
  const material = new THREE.MeshStandardMaterial({ map: canvasTexture(512, 512, draw), transparent: true, roughness: 0.5 })
  const mesh = new THREE.Mesh(geometry, material)
  mesh.position.y = y
  group.add(mesh)
}
const beanDecal = (color) => (g, w) => bean(g, w / 2, w / 2, w * 0.36, markColor(color), isLight(color) ? '#ffffff' : shade(color, -0.08))
/** Kutunun ön (4) yüzüne özel doku, diğerlerine düz malzeme */
const facedBox = (group, [w, h, d], front, sides, position, rotation) =>
  add(group, new THREE.BoxGeometry(w, h, d), [sides, sides, sides, sides, front, sides], position, rotation)

const pouch = (w, h, d) => {
  const geometry = new THREE.BoxGeometry(w, h, d, 40, 60, 16)
  const p = geometry.attributes.position
  for (let i = 0; i < p.count; i++) {
    let x = p.getX(i); const y = p.getY(i); let z = p.getZ(i)
    const t = (y + h / 2) / h
    const close = THREE.MathUtils.smoothstep(t, 0.42, 0.93)
    const bulge = 1 + 0.16 * Math.sin(Math.PI * Math.min(1, t * 1.15)) * (1 - (2 * x / w) ** 2)
    z *= (1 - close * 0.95) * bulge
    const crease = 0.012 * Math.sin(x * 9 + y * 5) * Math.sin(y * 7 - x * 3) * (0.35 + close)
    z += Math.sign(z || 1) * crease
    x *= 1 - 0.05 * Math.sin(Math.PI * t) + close * 0.02
    // Yan körükler ortada içe kıvrılır
    if (Math.abs(Math.abs(p.getX(i)) - w / 2) < 1e-4) x -= Math.sign(x) * 0.1 * close * (1 - Math.min(1, Math.abs(p.getZ(i)) / (d / 2)))
    p.setXYZ(i, x, y, z)
  }
  geometry.computeVertexNormals()
  return geometry
}

// ------------------------------------------------------------ ürünler (zemin y=0)
const products = {
  bag(o, c, l) {
    const base = '#f4f0e9'
    const front = paper(base, canvasTexture(1024, 1536, (g, w, h) => {
      g.fillStyle = base; g.fillRect(0, 0, w, h)
      g.fillStyle = '#ddd5c7'; g.fillRect(0, 70, w, 10); g.fillRect(0, 112, w, 5)
      bean(g, w / 2, 560, 92, c, base)
      g.fillStyle = c; g.beginPath(); g.roundRect(150, 760, w - 300, 500, 16); g.fill()
      write(g, l, w / 2, 905, 170, '#fff', w - 380); lines(g, w / 2, 1035, 420, 3, 'rgba(255,255,255,.65)')
      write(g, 'taze kavrulmuş kahve', w / 2, 1175, 56, '#fff', w - 380)
    }))
    const side = paper(shade(c, -0.02))
    const back = paper(base)
    add(o, pouch(1.36, 2.2, 0.78), [side, side, back, back, front, back], [0, 1.1, 0])
    return { yaw: -0.42 }
  },
  box(o, c, l) {
    const face = (w, h, draw) => paper('#fff', canvasTexture(w, h, (g) => { g.fillStyle = '#f7f4ee'; g.fillRect(0, 0, w, h); g.fillStyle = c; g.fillRect(0, h * 0.62, w, h * 0.38); draw(g) }))
    const front = face(1024, 1160, (g) => { bean(g, 512, 330, 135, c, '#f7f4ee'); write(g, 'pratik filtre kahve', 512, 570, 88, '#2a2f38', 860); write(g, l, 512, 920, 190, '#fff', 880); write(g, '5 adet', 512, 1070, 62, '#fff', 500) })
    const side = face(600, 1160, (g) => { lines(g, 300, 230, 360, 6, '#cfc8bb'); write(g, 'sıcak su yeter', 300, 930, 72, '#fff', 500) })
    const top = paper('#f7f4ee')
    add(o, new THREE.BoxGeometry(1.42, 1.62, 0.86), [side, side, top, top, front, front], [0, 0.81, 0])
    return { yaw: -0.55 }
  },
  tin(o, c, l) {
    const wrap = mat('#fff', { roughness: 0.42, clearcoat: 0.4, map: canvasTexture(2048, 1024, (g, w, h) => {
      g.fillStyle = c; g.fillRect(0, 0, w, h)
      g.fillStyle = 'rgba(255,255,255,.14)'; for (let i = 0; i < 64; i++) { g.beginPath(); g.moveTo(i * 32, h); g.lineTo(i * 32 + 16, h - 74); g.lineTo(i * 32 + 32, h); g.fill(); g.beginPath(); g.moveTo(i * 32, 0); g.lineTo(i * 32 + 16, 74); g.lineTo(i * 32 + 32, 0); g.fill() }
      g.fillStyle = '#fbf6ec'; g.beginPath(); g.ellipse(w / 2, h / 2, 250, 370, 0, 0, 7); g.fill()
      bean(g, w / 2, 350, 92, c, '#fbf6ec'); write(g, l, w / 2, 560, 150, c, 410); lines(g, w / 2, 670, 230, 2, c)
    }) })
    const body = add(o, cyl(0.62, 0.62, 1.62), [wrap, gold(), gold()], [0, 0.82, 0], [0, Math.PI, 0])
    body.geometry.rotateY(0)
    add(o, lathe([[0, 0.28], [0.6, 0.28], [0.645, 0.25], [0.645, 0], [0.6, 0]]), gold(), [0, 1.6, 0])
    return { yaw: 0 }
  },
  capsules(o, c, l) {
    const face = paper('#fff', canvasTexture(1400, 650, (g, w, h) => { g.fillStyle = c; g.fillRect(0, 0, w, h); bean(g, 220, 190, 110, markColor(c), c); write(g, l, 390, 165, 180, markColor(c), 900, 'left'); write(g, '10 kapsül', 394, 290, 72, markColor(c), 700, 'left') }))
    facedBox(o, [2.1, 0.98, 0.6], face, paper(shade(c, -0.05)), [0, 0.49, -0.7])
    for (const [x, z] of [[-0.62, 0.42], [0, 0.55], [0.62, 0.42]]) {
      add(o, lathe([[0, 0.42], [0.13, 0.42], [0.17, 0.38], [0.25, 0.03], [0.3, 0.02], [0.3, 0], [0, 0]]), mat(c, { metalness: 0.75, roughness: 0.32 }), [x, 0, z])
    }
    return { yaw: -0.22 }
  },
  thermos(o, c) {
    const body = satin(c)
    add(o, lathe([[0, 0], [0.36, 0], [0.4, 0.04], [0.4, 1.62], [0.385, 1.7], [0.36, 1.74]]), body)
    add(o, cyl(0.372, 0.372, 0.05), steel(), [0, 1.76, 0])
    add(o, lathe([[0.37, 0], [0.38, 0.03], [0.38, 0.46], [0.35, 0.52], [0, 0.54]]), satin(shade(c, isLight(c) ? -0.06 : 0.035)), [0, 1.785, 0])
    decal(o, 0.4, 0.98, 0.36, beanDecal(c))
    return { yaw: -0.18 }
  },
  tumbler(o, c) {
    const metallic = mat(c, { metalness: 0.7, roughness: 0.27, clearcoat: 0.8, clearcoatRoughness: 0.15 })
    add(o, lathe([[0, 0], [0.33, 0], [0.36, 0.05], [0.4, 0.5], [0.52, 1.6]]), metallic)
    add(o, lathe([[0.53, 0], [0.55, 0.03], [0.55, 0.12], [0.5, 0.17], [0, 0.18]]), plastic(shade(c, isLight(c) ? -0.04 : 0.02)), [0, 1.6, 0])
    add(o, cyl(0.04, 0.04, 1.1, 24), plastic(shade(c, 0.06)), [0.13, 2.1, 0], [0, 0, -0.12])
    decal(o, 0.415, 0.78, 0.34, beanDecal(c), 0.45)
    return { yaw: 0 }
  },
  mug(o, c) {
    const m = ceramic(c)
    add(o, lathe([[0, 0], [0.5, 0], [0.6, 0.06], [0.64, 0.2], [0.65, 1.2], [0.625, 1.23], [0.6, 1.2], [0.6, 0.2], [0, 0.16]]), m)
    add(o, new THREE.CircleGeometry(0.6, 64), coffee(), [0, 1.08, 0], [-Math.PI / 2, 0, 0])
    add(o, tube([[0.6, 0.98, 0], [0.86, 1.02, 0], [1.02, 0.78, 0], [0.98, 0.45, 0], [0.8, 0.26, 0], [0.6, 0.28, 0]], 0.075), m)
    decal(o, 0.65, 0.62, 0.5, beanDecal(c))
    return { yaw: 0.12 }
  },
  dripper(o, c) {
    const m = c === '#9fc3d1' ? glass() : ceramic(c)
    add(o, lathe([[0, 0], [0.5, 0], [0.58, 0.08], [0.62, 0.3], [0.5, 0.72], [0.4, 0.82], [0.42, 0.9]]), glass())
    add(o, lathe([[0, 0.02], [0.49, 0.02], [0.57, 0.1], [0.6, 0.3], [0.585, 0.36], [0, 0.36]]), coffee())
    add(o, cyl(0.62, 0.62, 0.07), m, [0, 0.95, 0])
    add(o, lathe([[0.2, 0], [0.26, 0.02], [0.78, 0.74], [0.75, 0.76], [0.2, 0.06]]), m, [0, 0.98, 0])
    add(o, lathe([[0.2, 0.05], [0.72, 0.8], [0.71, 0.8], [0.19, 0.05]]), paper('#f3ece0'), [0, 1.0, 0])
    add(o, tube([[0.58, 1.45, 0], [0.86, 1.46, 0], [0.92, 1.22, 0], [0.5, 1.12, 0]], 0.055), m)
    add(o, tube([[0.6, 0.62, 0], [0.86, 0.6, 0], [0.88, 0.28, 0], [0.62, 0.22, 0]], 0.045), glass())
    return { yaw: 0.35 }
  },
  press(o, c) {
    add(o, cyl(0.5, 0.5, 1.5), glass(), [0, 0.8, 0])
    add(o, cyl(0.485, 0.485, 0.95), coffee(), [0, 0.55, 0])
    add(o, cyl(0.52, 0.52, 0.09), steel(), [0, 0.05, 0]); add(o, cyl(0.52, 0.52, 0.07), steel(), [0, 1.42, 0]); add(o, cyl(0.52, 0.52, 0.05), steel(), [0, 0.62, 0])
    for (let i = 0; i < 4; i++) { const a = Math.PI / 4 + (i * Math.PI) / 2; add(o, new THREE.BoxGeometry(0.07, 1.4, 0.02), steel(), [Math.sin(a) * 0.515, 0.72, Math.cos(a) * 0.515], [0, a, 0]) }
    add(o, lathe([[0.54, 0], [0.54, 0.06], [0.46, 0.14], [0.12, 0.2], [0, 0.2]]), steel(), [0, 1.55, 0])
    add(o, cyl(0.022, 0.022, 0.42, 20), steel(), [0, 1.92, 0]); add(o, new THREE.SphereGeometry(0.1, 40, 24), plastic(c), [0, 2.16, 0])
    add(o, tube([[0.52, 1.36, 0], [0.86, 1.34, 0], [0.94, 1.1, 0], [0.92, 0.5, 0], [0.78, 0.3, 0], [0.52, 0.3, 0]], 0.065), plastic(c))
    return { yaw: 0.3 }
  },
  moka(o, c) {
    const m = mat(c, { metalness: c === '#b7bac1' ? 1 : 0.55, roughness: 0.26, flatShading: true })
    const black = plastic('#1d1d20')
    add(o, lathe([[0, 0], [0.62, 0], [0.62, 0.05], [0.46, 0.78]], 8), m); add(o, cyl(0.47, 0.47, 0.1), steel(), [0, 0.82, 0])
    add(o, lathe([[0.44, 0], [0.42, 0.06], [0.6, 0.86], [0.58, 0.87]], 8), m, [0, 0.86, 0])
    add(o, lathe([[0.61, 0], [0.6, 0.03], [0.1, 0.24], [0, 0.25]], 8), m, [0, 1.72, 0]); add(o, new THREE.SphereGeometry(0.085, 32, 20), black, [0, 2.04, 0])
    add(o, new THREE.ConeGeometry(0.16, 0.34, 4), m, [-0.6, 1.56, 0], [0, 0, 2.5])
    add(o, tube([[0.56, 1.64, 0], [0.92, 1.66, 0], [0.98, 1.5, 0], [0.86, 0.92, 0]], 0.07), black)
    return { yaw: 0.35 }
  },
  carafe(o, c) {
    add(o, lathe([[0, 0], [0.6, 0], [0.68, 0.08], [0.62, 0.4], [0.17, 1.12], [0.17, 1.24], [0.56, 2.1]]), glass())
    add(o, lathe([[0, 0.02], [0.59, 0.02], [0.665, 0.09], [0.61, 0.4], [0.47, 0.62], [0, 0.62]]), coffee())
    add(o, lathe([[0.3, 0], [0.21, 0.18], [0.3, 0.4]]), wood(c), [0, 0.96, 0]); add(o, new THREE.TorusGeometry(0.235, 0.022, 14, 60), wood('#e2c79d'), [0, 1.15, 0], [Math.PI / 2, 0, 0]); add(o, new THREE.SphereGeometry(0.06, 24, 16), wood('#7a4a26'), [0, 1.1, 0.27])
    add(o, lathe([[0.02, 0], [0.56, 0.92], [0.55, 0.92], [0.01, 0]]), paper('#f5eee2'), [0, 1.22, 0])
    return { yaw: 0 }
  },
  kettle(o, c) {
    const m = mat(c, { metalness: 0.45, roughness: 0.42 })
    add(o, lathe([[0, 0], [0.74, 0], [0.78, 0.05], [0.72, 0.3], [0.52, 0.98], [0.5, 1.02]]), m); add(o, lathe([[0.51, 0], [0.5, 0.05], [0.1, 0.1], [0, 0.1]]), m, [0, 1.02, 0]); add(o, new THREE.SphereGeometry(0.085, 32, 20), wood(), [0, 1.2, 0])
    add(o, tube([[-0.68, 0.24, 0], [-1.02, 0.34, 0], [-1.02, 0.78, 0], [-1.08, 1.14, 0], [-1.32, 1.2, 0]], 0.055), m)
    add(o, tube([[0.52, 0.94, 0], [0.86, 1.18, 0], [1.16, 1.06, 0], [1.14, 0.72, 0], [1.02, 0.42, 0]], 0.065), wood())
    return { yaw: 0.2 }
  },
  jug(o) {
    const g = lathe([[0, 0], [0.5, 0], [0.55, 0.05], [0.58, 0.35], [0.45, 0.85], [0.5, 1.18], [0.485, 1.18], [0.43, 0.85]])
    const p = g.attributes.position
    for (let i = 0; i < p.count; i++) { const y = p.getY(i); const x = p.getX(i); if (y > 0.9 && x < -0.2) { const k = (y - 0.9) / 0.28; const f = Math.max(0, 1 - Math.abs(p.getZ(i)) / 0.26); p.setX(i, x - 0.24 * k * f); p.setY(i, y + 0.07 * k * f) } }
    g.computeVertexNormals()
    const m = steel(); m.side = THREE.DoubleSide
    add(o, g, m); add(o, tube([[0.46, 1.04, 0], [0.82, 1.06, 0], [0.92, 0.78, 0], [0.84, 0.38, 0], [0.57, 0.34, 0]], 0.05), steel())
    return { yaw: 0.25 }
  },
  scale(o, c) {
    add(o, new RoundedBoxGeometry(2.1, 0.26, 1.7, 6, 0.1), plastic(c), [0, 0.13, 0]); add(o, new RoundedBoxGeometry(1.8, 0.07, 1.16, 4, 0.03), mat('#2d3036', { roughness: 0.25, clearcoat: 1 }), [0, 0.29, -0.2])
    const screen = new THREE.MeshBasicMaterial({ map: canvasTexture(700, 150, (g, w, h) => { g.fillStyle = '#111316'; g.beginPath(); g.roundRect(0, 0, w, h, 24); g.fill(); write(g, '18.0 g', 190, 80, 110, '#e9fff2', 320); write(g, '02:45', 520, 80, 110, '#e9fff2', 320) }), transparent: true })
    add(o, new THREE.PlaneGeometry(0.95, 0.2), screen, [0, 0.264, 0.6], [-Math.PI / 2, 0, 0])
    return { yaw: -0.35, pitch: 0.55 }
  },
  grinder(o, c) {
    const m = satin(c)
    add(o, cyl(0.36, 0.36, 0.82), m, [0, 0.41, 0]); add(o, cyl(0.39, 0.39, 0.1), steel(), [0, 0.87, 0]); add(o, cyl(0.38, 0.38, 0.92), m, [0, 1.38, 0]); add(o, lathe([[0.39, 0], [0.39, 0.06], [0.12, 0.13], [0, 0.13]]), steel(), [0, 1.84, 0])
    add(o, cyl(0.05, 0.05, 0.16, 24), steel(), [0, 2.02, 0]); add(o, new RoundedBoxGeometry(0.98, 0.05, 0.13, 3, 0.02), steel(), [0.42, 2.1, 0]); add(o, new THREE.SphereGeometry(0.15, 40, 26), wood(), [0.86, 2.26, 0]); decal(o, 0.38, 1.4, 0.36, beanDecal(c))
    return { yaw: 0.25 }
  },
  tote(o, c) {
    const front = paper(c, canvasTexture(1024, 1100, (g, w, h) => {
      g.fillStyle = c; g.fillRect(0, 0, w, h); g.fillStyle = 'rgba(0,0,0,.05)'; for (let i = 0; i < h; i += 6) g.fillRect(0, i, w, 2); for (let i = 0; i < w; i += 6) g.fillRect(i, 0, 2, h)
      bean(g, w / 2, 470, 150, markColor(c), c); write(g, 'demle · paylaş', w / 2, 760, 118, markColor(c), 720)
    }))
    const side = paper(shade(c, -0.03)); const g = new THREE.BoxGeometry(1.75, 1.85, 0.34, 40, 40, 4); const p = g.attributes.position
    for (let i = 0; i < p.count; i++) { const x = p.getX(i); const y = p.getY(i); const t = (y + 0.925) / 1.85; p.setZ(i, p.getZ(i) * (1 - t * 0.75) + 0.03 * Math.sin(x * 5 + y * 2) * t); p.setX(i, x * (1 - 0.05 * t)) }
    g.computeVertexNormals(); add(o, g, [side, side, side, side, front, side], [0, 0.93, 0])
    for (const z of [0.06, -0.06]) add(o, tube([[-0.38, 1.72, z], [-0.36, 2.2, z], [0, 2.52, z * 1.4], [0.36, 2.2, z], [0.38, 1.72, z]], 0.045), side)
    return { yaw: -0.22 }
  },
  candle(o, c) {
    add(o, cyl(0.56, 0.54, 1.25), glass(), [0, 0.63, 0]); add(o, cyl(0.53, 0.52, 0.95), mat('#f3e6cf', { roughness: 0.5 }), [0, 0.5, 0]); add(o, cyl(0.018, 0.018, 0.2, 12), plastic('#2a2a2a'), [0, 1.07, 0])
    decal(o, 0.56, 0.6, 0.72, (g, w) => { g.fillStyle = c; g.beginPath(); g.roundRect(10, 40, w - 20, w - 80, 20); g.fill(); bean(g, w / 2, 180, 62, '#fff', c); write(g, 'kahve mumu', w / 2, 320, 86, '#fff', 400); write(g, '180 g', w / 2, 400, 46, '#fff', 200) })
    return { yaw: 0 }
  },
  keychain(o, c) {
    add(o, new THREE.TorusGeometry(0.36, 0.035, 20, 90), steel(), [0, 2.0, 0]); for (let i = 0; i < 4; i++) add(o, new THREE.TorusGeometry(0.075, 0.02, 12, 32), steel(), [0, 1.58 - i * 0.115, 0], [0, i % 2 ? Math.PI / 2 : 0, 0])
    const face = ceramic('#fff'); face.map = canvasTexture(1024, 1024, (g, w) => { g.fillStyle = c; g.fillRect(0, 0, w, w); g.strokeStyle = '#d8b26a'; g.lineWidth = 26; g.beginPath(); g.arc(w / 2, w / 2, 440, 0, 7); g.stroke(); bean(g, w / 2, w / 2, 250, '#fff', c) })
    const disc = add(o, cyl(0.58, 0.58, 0.09), [gold(), face, gold()], [0, 0.62, 0], [Math.PI / 2, Math.PI / 2, 0]); disc.rotation.set(Math.PI / 2, 0, 0)
    face.map.center.set(0.5, 0.5)
    return { yaw: -0.3, noFloor: true }
  },
  sheet(o, c) {
    const art = paper('#fff', canvasTexture(900, 1300, (g, w) => {
      g.fillStyle = '#fff'; g.fillRect(0, 0, w, 1300); g.fillStyle = c; g.fillRect(0, 0, w, 190); write(g, 'çıkartma seti', w / 2, 102, 130, '#fff', 760)
      const st = (x, y, fn) => { g.save(); g.shadowColor = 'rgba(0,0,0,.25)'; g.shadowBlur = 10; g.shadowOffsetY = 4; fn(x, y); g.restore() }
      st(190, 370, (x, y) => bean(g, x, y, 100, c, '#fff')); st(450, 370, (x, y) => { g.fillStyle = '#f59a00'; g.beginPath(); g.arc(x, y, 100, 0, 7); g.fill(); write(g, 'demle', x, y + 4, 76, '#fff', 170) }); st(710, 370, (x, y) => bean(g, x, y, 100, '#6b3f26', '#fff'))
      st(0, 0, () => { g.fillStyle = '#0a5c4a'; g.beginPath(); g.roundRect(80, 540, 330, 170, 85); g.fill(); write(g, 'v60', 245, 630, 120, '#fff', 280) }); st(0, 0, () => { g.fillStyle = c; g.beginPath(); g.moveTo(520, 530); g.lineTo(800, 530); g.lineTo(750, 760); g.lineTo(570, 760); g.fill(); write(g, 'latte', 660, 640, 84, '#fff', 180) })
      st(0, 0, () => { g.fillStyle = '#e8d6b8'; g.beginPath(); g.arc(230, 940, 130, 0, 7); g.fill(); bean(g, 230, 940, 70, '#6b3f26', '#e8d6b8') }); st(0, 0, () => { g.fillStyle = '#1d2f52'; g.beginPath(); g.roundRect(440, 850, 380, 130, 65); g.fill(); write(g, 'bir kahve daha', 630, 918, 84, '#fff', 330) }); st(620, 1130, (x, y) => bean(g, x, y, 84, '#0a5c4a', '#fff'))
    }))
    facedBox(o, [1.5, 2.17, 0.02], art, paper('#eee'), [0, 1.09, 0], [-0.06, 0, 0])
    return { yaw: -0.3 }
  },
  notebook(o, c) {
    const cover = paper(c, canvasTexture(900, 1250, (g, w, h) => { g.fillStyle = c; g.fillRect(0, 0, w, h); g.fillStyle = 'rgba(0,0,0,.14)'; g.fillRect(0, 0, 90, h); bean(g, 430, 460, 130, '#fff', c); write(g, 'demleme defteri', 430, 740, 110, '#fff', 540); lines(g, 430, 830, 280, 2, 'rgba(255,255,255,.6)') }))
    facedBox(o, [1.52, 2.1, 0.03], cover, paper(c), [0, 1.06, 0.12]); add(o, new THREE.BoxGeometry(1.47, 2.04, 0.2), paper('#f3eee3'), [0, 1.05, 0]); facedBox(o, [1.52, 2.1, 0.03], paper(c), paper(c), [0, 1.06, -0.12]); add(o, new THREE.BoxGeometry(0.05, 2.12, 0.3), plastic('#e9e4da'), [0.6, 1.06, 0])
    return { yaw: -0.5 }
  },
  giftbox(o, c) {
    add(o, new THREE.BoxGeometry(1.9, 1.05, 1.3), paper(c), [0, 0.53, 0]); add(o, new THREE.BoxGeometry(1.98, 0.26, 1.38), paper(shade(c, 0.02)), [0, 1.14, 0])
    const ribbon = mat('#e3bf7d', { roughness: 0.35, sheen: 1 }); add(o, new THREE.BoxGeometry(0.2, 1.29, 1.4), ribbon, [0, 0.645, 0]); add(o, new THREE.BoxGeometry(2, 1.29, 0.2), ribbon, [0, 0.645, 0])
    for (const s of [-1, 1]) { const loop = add(o, new THREE.TorusGeometry(0.24, 0.055, 14, 60), ribbon, [s * 0.27, 1.44, 0], [0.3, 0, s * -0.35]); loop.scale.set(1.25, 0.72, 2.2); add(o, new THREE.BoxGeometry(0.13, 0.5, 0.02), ribbon, [s * 0.22, 1.1, 0.71], [0, 0, s * 0.35]) }
    add(o, new THREE.SphereGeometry(0.11, 30, 20), ribbon, [0, 1.4, 0])
    return { yaw: -0.5 }
  },
  bar(o, c, l) {
    const front = mat('#fff', { roughness: 0.5, map: canvasTexture(800, 1600, (g, w, h) => { g.fillStyle = '#d8b26a'; g.fillRect(0, 0, w, h); g.fillStyle = c; g.fillRect(0, 150, w, h - 300); bean(g, w / 2, 480, 130, '#fff', c); write(g, l, w / 2, 790, 170, '#fff', 640); lines(g, w / 2, 920, 320, 3, 'rgba(255,255,255,.55)'); write(g, 'el yapımı · 80 g', w / 2, 1280, 82, '#fff', 600) }) })
    facedBox(o, [1.12, 2.24, 0.13], front, mat(shade(c, -0.03), { roughness: 0.5 }), [0, 1.12, 0], [-0.05, 0, 0])
    return { yaw: -0.38 }
  },
  wafer(o, c, l) {
    const top = mat('#fff', { roughness: 0.3, metalness: 0.2, clearcoat: 0.6, map: canvasTexture(1400, 520, (g, w, h) => { g.fillStyle = c; g.fillRect(0, 0, w, h); g.fillStyle = 'rgba(255,255,255,.18)'; for (let i = 0; i < 12; i++) { g.fillRect(i * 9, 0, 4, h); g.fillRect(w - i * 9, 0, 4, h) } bean(g, 270, h / 2, 110, '#fff', c); write(g, l, 420, h / 2, 190, '#fff', 780, 'left') }) })
    for (const [i, [x, z, r]] of [[0, 0, -0.05], [0.05, 0.04, 0.12], [-0.04, 0, -0.02]].entries()) {
      const g = new RoundedBoxGeometry(2, 0.26, 0.76, 5, 0.1); const uv = g.attributes.uv; const p = g.attributes.position; const n = g.attributes.normal
      for (let k = 0; k < p.count; k++) { const edge = Math.max(0, (Math.abs(p.getX(k)) - 0.82) / 0.18); if (n.getY(k) > 0.4) uv.setXY(k, p.getX(k) / 2 + 0.5, 0.5 - p.getZ(k) / 0.76); else uv.setXY(k, 0.5, 0.03); p.setY(k, p.getY(k) * (1 - edge * 0.85)) }
      g.computeVertexNormals(); add(o, g, top, [x, 0.14 + i * 0.27, z], [0, r, 0])
    }
    return { yaw: -0.28, pitch: 0.62 }
  },
  cookie(o, c, l) {
    add(o, cyl(0.68, 0.54, 1.05), paper(c), [0, 0.53, 0]); add(o, cyl(0.7, 0.7, 0.09), paper(shade(c, 0.04)), [0, 1.06, 0])
    decal(o, 0.585, 0.52, 0.72, (g, w) => { g.fillStyle = '#fffaf0'; g.beginPath(); g.arc(w / 2, w / 2, w / 2 - 14, 0, 7); g.fill(); bean(g, w / 2, 160, 62, c, '#fffaf0'); write(g, l, w / 2, 300, 100, c, 380); write(g, 'kurabiye', w / 2, 380, 58, c, 280) }, 0.665)
    const dough = mat('#c38a4c', { roughness: 0.9 }); const chip = mat('#3a1c10', { roughness: 0.4 })
    for (const [x, y, z, rx, rz] of [[-0.3, 1.2, 0.05, 0.9, 0.35], [0.28, 1.22, -0.05, 0.85, -0.4], [0, 1.3, -0.22, 1.05, 0.05], [0.02, 1.16, 0.3, 1.0, 0]]) {
      const cookie = new THREE.Group(); add(cookie, lathe([[0, 0.09], [0.24, 0.085], [0.34, 0.05], [0.36, 0], [0.3, -0.04], [0, -0.04]]), dough)
      for (let i = 0; i < 9; i++) { const a = i * 2.4; const r = 0.06 + (i % 4) * 0.075; add(cookie, new THREE.SphereGeometry(0.04, 14, 10), chip, [Math.cos(a) * r, 0.085, Math.sin(a) * r]) }
      cookie.position.set(x, y, z); cookie.rotation.set(rx, 0, rz); o.add(cookie)
    }
    return { yaw: 0 }
  },
}

document.fonts.load('100px "Bebas Neue"', 'ŞİĞ').then(() => document.fonts.load('100px "Bebas Neue"', 'ABC')).then(() => { window.ready = true })

window.renderProduct = (shape, color, label, closeUp) => {
  const scene = new THREE.Scene()
  scene.environment = environment
  scene.environmentIntensity = 0.85
  const key = new THREE.DirectionalLight('#ffffff', 1.9)
  key.position.set(-1.5, 6.5, 2.6); key.castShadow = true
  key.shadow.mapSize.set(1024, 1024); key.shadow.radius = 16; key.shadow.blurSamples = 25; key.shadow.bias = -0.0006
  Object.assign(key.shadow.camera, { left: -3, right: 3, top: 3, bottom: -3 })
  const fill = new THREE.DirectionalLight('#ffffff', 0.55); fill.position.set(4, 2, 4)
  scene.add(key, fill)
  const object = new THREE.Group()
  const { yaw, pitch = 0.17, noFloor } = products[shape](object, color, label || '')
  object.rotation.y = closeUp ? yaw * -1 + 0.12 : yaw
  scene.add(object)
  if (!noFloor) { const floor = new THREE.Mesh(new THREE.PlaneGeometry(14, 14), new THREE.ShadowMaterial({ opacity: 0.17 })); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; scene.add(floor) }
  // Kadraj: dönmüş ürünün gerçek sınır kutusu görüntüye sığdırılır.
  const bounds = new THREE.Box3().setFromObject(object, true)
  const center = bounds.getCenter(new THREE.Vector3())
  const size = bounds.getSize(new THREE.Vector3())
  const extent = Math.max(size.x, size.y + size.z * Math.sin(pitch)) * (closeUp ? 0.86 : 1.16)
  const distance = extent / 2 / Math.tan((camera.fov * Math.PI) / 360) + size.z / 2
  camera.position.set(center.x, center.y + Math.sin(pitch) * distance, center.z + Math.cos(pitch) * distance)
  camera.lookAt(center)
  renderer.render(scene, camera)
  const out = document.createElement('canvas'); out.width = out.height = SIZE
  const g = out.getContext('2d'); g.imageSmoothingQuality = 'high'
  if (closeUp) { g.fillStyle = '#f6f5f3'; g.fillRect(0, 0, SIZE, SIZE) }
  g.drawImage(renderer.domElement, 0, 0, SIZE, SIZE)
  scene.traverse((node) => { if (node.isMesh) { node.geometry.dispose(); for (const m of [node.material].flat()) { m.map?.dispose(); m.dispose() } } })
  return out.toDataURL('image/webp', 0.88)
}
