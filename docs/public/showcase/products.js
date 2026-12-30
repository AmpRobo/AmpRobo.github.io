const T = THREE
const find = (selector) => document.querySelector(selector)
const stage = find('aside')
const tabs = [...document.querySelectorAll('nav button')]
const zh = new URLSearchParams(location.search).get('lang') === 'zh-CN'
const copy = JSON.parse(window.frameElement.dataset.copy)
document.documentElement.lang = zh ? 'zh-CN' : 'en'
document.title = copy.title
find('header strong').textContent = copy.kicker
find('footer span').textContent = copy.kicker
find('footer small').textContent = copy.title
find('#intro h2').textContent = copy.title
find('#intro p').textContent = copy.lead
if (zh) {
  find('#overview').textContent = '平台概览 ↗'
  find('dialog button').textContent = '关闭 ×'
  find('dialog img').alt = '产品详情'
}
const modules = zh
  ? ['感知', '定位', '规划', '控制']
  : ['Perception', 'Localization', 'Planning', 'Control']
const chapters = [
  [
    copy.items.cloud.role,
    copy.items.cloud.desc,
    '#116b9c',
    '#d6e9f8',
    ['cloud-robo-1.png', 'cloud-robo-2.png'],
  ],
  [
    copy.items.amp.role,
    copy.items.amp.desc,
    '#007260',
    '#d2eee8',
    ['amp-robo.png'],
  ],
  [
    copy.items.edge.role,
    copy.items.edge.desc,
    '#995709',
    '#f5e8d1',
    [
      'robot-full.webp',
      'robot-head.webp',
      'edge-robo.png',
      ...Array.from({ length: 5 }, (_, i) => 'edge-robo-' + (i + 1) + '.png'),
    ],
  ],
]
const reduced = matchMedia('(prefers-reduced-motion:reduce)').matches
const dialog = find('dialog')
dialog.querySelector('button').onclick = () => dialog.close()
dialog.onclick = (e) => {
  if (e.target === dialog) dialog.close()
}
const host = window.frameElement.parentElement
const range = () => host.offsetHeight - innerHeight
const offset = () =>
  parseFloat(parent.getComputedStyle(window.frameElement).top)
const getProgress = () =>
  (offset() - host.getBoundingClientRect().top) / range()
const syncTheme = () =>
  document.documentElement.classList.toggle(
    'dark',
    parent.document.documentElement.classList.contains('dark'),
  )
syncTheme()
const observer = new MutationObserver(syncTheme)
observer.observe(parent.document.documentElement, {
  attributes: true,
  attributeFilter: ['class'],
})
window.addEventListener('pagehide', () => observer.disconnect())
tabs.forEach(
  (button, i) =>
    (button.onclick = () =>
      parent.scrollTo({
        top:
          parent.scrollY +
          host.getBoundingClientRect().top -
          offset() +
          range() * [0, 0.27, 0.46][i],
        behavior: reduced ? 'instant' : 'smooth',
      })),
)
find('#overview').onclick = () => {
  find('#intro').hidden = false
  dialog.querySelector('img').style.display = 'none'
  dialog.showModal()
}
const svg = find('svg')
function shape(name, attrs) {
  const node = document.createElementNS(svg.namespaceURI, name)
  for (const [key, value] of Object.entries(attrs))
    node.setAttribute(key, value)
  svg.append(node)
  return node
}
let index = -1
function change(i) {
  index = i
  const [role, description, ink, wash, images] = chapters[i]
  const section = find('section')
  section.style.setProperty('--ink', ink)
  tabs.forEach((tab, k) => tab.setAttribute('aria-current', k === i))
  find('label').textContent = '0' + (i + 1) + ' / ' + role
  find('h1').textContent = tabs[i].textContent
  find('p').textContent = description
  const media = find('.media')
  media.className = 'media ' + ['cloud', 'amp', 'edge'][i]
  media.replaceChildren()
  svg.replaceChildren()
  images.forEach((src, k) => {
    const button = document.createElement('button')
    const img = new Image()
    img.src =
      '../img/' + (src.startsWith('robot-') ? 'hero/' : 'products/') + src
    img.alt =
      copy.view +
      ' · ' +
      tabs[i].textContent +
      ' ' +
      (k + 1) +
      ' / ' +
      images.length
    button.append(img)
    button.onclick = () => {
      find('#intro').hidden = true
      dialog.querySelector('img').style.display = 'block'
      dialog.querySelector('img').src = img.src
      dialog.showModal()
    }
    media.append(button)
    if (i === 2) {
      button.style.left = 5 + (k % 4) * 24 + '%'
      button.style.top = (k < 4 ? 1 : 81) + '%'
    }
    if (i !== 1) {
      const x = i === 0 ? 155 + k * 290 : 84 + (k % 4) * 144
      const y = i === 0 ? 120 : k < 4 ? 50 : 450
      const d =
        'M' +
        x +
        ' ' +
        y +
        ' Q' +
        x +
        ' 260 ' +
        (145 + (k % 4) * 98) +
        ' ' +
        (i === 0 ? 340 : 250)
      shape('path', {
        d,
        stroke: ink,
        opacity: 0.35,
        fill: 'none',
        'stroke-dasharray': '4 4',
      })
      const pulse = shape('circle', { r: 3, fill: ink })
      const motion = document.createElementNS(svg.namespaceURI, 'animateMotion')
      motion.setAttribute('path', d)
      motion.setAttribute('dur', 1.8 + k * 0.16 + 's')
      motion.setAttribute('repeatCount', 'indefinite')
      if (!reduced) pulse.append(motion)
    }
  })
  if (i === 1) {
    for (let k = 0; k < 600; k++) {
      const a = k * 2.4,
        r = 55 + (k % 180)
      shape('circle', {
        cx: 300 + 1.24 * Math.sin(a) * r,
        cy: 270 + Math.cos(a) * r * 0.85,
        r: 1.25,
        fill: ink,
        opacity: 0.4,
      })
    }
    const scan = shape('rect', {
      x: 0,
      y: 90,
      width: 3,
      height: 312,
      fill: ink,
      opacity: 0.28,
    })
    if (!reduced)
      scan.animate(
        [{ transform: 'translateX(50px)' }, { transform: 'translateX(550px)' }],
        { duration: 2700, direction: 'alternate', iterations: Infinity },
      )
    const path = shape('path', {
      d: 'M35 392 Q160 475 300 295 T565 100',
      stroke: ink,
      'stroke-width': 3,
      'stroke-dasharray': '9 6',
      fill: 'none',
    })
    if (!reduced)
      path.animate([{ strokeDashoffset: 150 }, { strokeDashoffset: 0 }], {
        duration: 2200,
        iterations: Infinity,
      })
    for (const [k, name] of modules.entries()) {
      const text = shape('text', {
        x: 76 + 149 * k,
        y: 471,
        'text-anchor': 'middle',
        fill: ink,
        'font-size': 18,
        'font-family': 'monospace',
      })
      text.textContent = name
      if (!reduced)
        text.animate([{ opacity: 0.35 }, { opacity: 1 }, { opacity: 0.35 }], {
          duration: 3000,
          delay: k * 500,
          iterations: Infinity,
        })
    }
  }
}
const scene = new T.Scene()
const camera = new T.OrthographicCamera(-700, 700, 700, -700, 1, 6000)
camera.position.z = 3000
const body = new T.Group()
scene.add(body, new T.HemisphereLight(0xf3faff, 0x8c9aab, 1.45))
for (const [x, y, z, power] of [
  [-2, 4, 2, 3],
  [1, 2, -2, 5],
  [3, -1, 1, 1.6],
]) {
  const light = new T.DirectionalLight(0xffffff, power)
  light.position.set(x, y, z)
  scene.add(light)
}
const parts = {}
function decode(data, Type) {
  return new Type(Uint8Array.from(atob(data), (c) => c.charCodeAt(0)).buffer)
}
for (const [name, [positions, indices]] of Object.entries(models)) {
  const geometry = new T.BufferGeometry()
  geometry.setAttribute(
    'position',
    new T.BufferAttribute(decode(positions, Float32Array), 3),
  )
  geometry.setIndex(new T.BufferAttribute(decode(indices, Uint32Array), 1))
  geometry.computeVertexNormals()
  const color = name.includes('rotor')
    ? 0x87949d
    : name.includes('joint')
      ? 0x516775
      : 0x253747
  parts[name] = new T.Mesh(
    geometry,
    new T.MeshStandardMaterial({ color, metalness: 0.36, roughness: 0.36 }),
  )
}
function mount(parent, x, y, z, roll = 0, yaw = 0) {
  const frame = new T.Group()
  frame.position.set(x, y, z)
  frame.rotation.set(roll, 0, yaw, 'ZYX')
  parent.add(frame)
  return frame
}
const rotors = [],
  joints = []
const rightAngle = Math.PI / 2
let link = mount(body, 0, 0, -470)
const head = parts.head_unit.clone()
head.rotation.y = Math.PI
head.position.z = -5.5
link.add(head)
for (let k = 0; k < 4; k++) {
  link.add(parts.screwdrive_segment_0.clone())
  for (const [side, z] of [
    ['left', 12.75],
    ['right', 82.5],
  ]) {
    const rotor = parts['screw_rotor_' + side + '_0'].clone()
    rotor.position.z = z
    rotors.push(rotor)
    link.add(rotor)
  }
  if (k === 3) break
  const a = mount(link, 0.043, 0, 177)
  a.add(parts.joint_unit_a.clone())
  const cross = mount(a, -19.0035, -0.084, 39.25, -rightAngle, -rightAngle)
  cross.add(parts.joint_unit_cross.clone())
  const b = mount(cross, -18.332, -37.96, 18.873, -rightAngle, rightAngle)
  b.add(parts.joint_unit_b.clone())
  joints.push(b)
  link = mount(b, -46.79, -0.087, -18.248, rightAngle, -rightAngle)
}
let renderer,
  drag = 0,
  start = 0
try {
  renderer = new T.WebGLRenderer({ alpha: true, antialias: true })
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5))
  stage.insertBefore(renderer.domElement, find('.media'))
  new ResizeObserver(() => {
    const w = stage.clientWidth,
      h = stage.clientHeight
    renderer.setSize(w, h, false)
    const span = Math.max(1300, (870 * w) / h)
    camera.left = -span / 2
    camera.right = span / 2
    camera.top = (span * h) / w / 2
    camera.bottom = -camera.top
    camera.updateProjectionMatrix()
  }).observe(stage)
  const canvas = renderer.domElement
  canvas.onpointerdown = (e) => {
    start = e.clientX
    canvas.setPointerCapture(e.pointerId)
  }
  canvas.onpointermove = (e) => {
    if (canvas.hasPointerCapture(e.pointerId)) {
      drag += (e.clientX - start) * 0.012
      start = e.clientX
    }
  }
} catch (error) {
  const photo = new Image()
  photo.className = 'fallback'
  photo.src = '../img/products/edge-robo.png'
  stage.insertBefore(photo, find('.media'))
  find('#guide').textContent = zh
    ? '图片预览 · 启用 WebGL 查看三维模型'
    : 'Photo preview · Enable WebGL for 3D'
}

const steps = zh
  ? [
      ['概览', 'ASR-SDM 内部结构', '四节机身通过关节相连。'],
      ['机头', '相机舱', '前端相机舱与第一节驱动舱分离。'],
      ['转子', '双螺旋转子', '左右螺旋转子向两侧展开，露出驱动舱。'],
      ['关节', '关节内部结构', '两个关节支架通过十字轴连接相邻的机身。'],
      ['装配', '七个部件', '一个相机舱、两个转子、一个驱动舱和三个关节部件。'],
    ]
  : [
      [
        'Overview',
        'Inside the ASR-SDM',
        'Four articulated segments form the body of this amphibious robot.',
      ],
      [
        'Head',
        'The camera head',
        'The front unit separates from the first drive segment.',
      ],
      [
        'Rotors',
        'Twin screw rotors',
        'The left and right rotors move apart to reveal the drive housing.',
      ],
      [
        'Joint',
        'Inside the joint',
        'Two joint halves and a central cross connect adjacent segments.',
      ],
      [
        'Assembly',
        'Seven components',
        'One head, two rotors, a drive housing and a three-part joint.',
      ],
    ]

const front = body.children[0]
const jointA = front.children[4]
const crossPiece = jointA.children[1]
const jointB = crossPiece.children[1]
const rear = jointB.children[1]
const pieces = [
  head,
  front.children[1],
  ...rotors.slice(0, 2),
  jointA.children[0],
  crossPiece.children[0],
  jointB.children[0],
  rear,
]
const origins = pieces.map((part) => {
  body.attach(part)
  return part.position.clone()
})
const guides = []
for (let k = 0; k < 4; k++) {
  const geometry = new T.BufferGeometry().setFromPoints([
    new T.Vector3(),
    new T.Vector3(),
  ])
  const guide = new T.Line(
    geometry,
    new T.LineDashedMaterial({
      color: 0xac721c,
      dashSize: 4,
      gapSize: 3,
      transparent: true,
    }),
  )
  body.add(guide)
  guides.push(guide)
}
function guideLine(k, a, b, amount) {
  const line = guides[k]
  line.geometry.setFromPoints([a, b])
  line.computeLineDistances()
  line.frustumCulled = false
  line.material.opacity = 0.8 * amount
}
const mix = T.MathUtils.lerp
function curve(p, start, end) {
  const x = T.MathUtils.clamp((p - start) / (end - start), 0, 1)
  return x * x * (3 - 2 * x)
}

let last = -1
let active = -1
const tint = new T.Color()
const colors = chapters.map((chapter) => new T.Color(chapter[3]))
function animate(ms) {
  requestAnimationFrame(animate)
  if (ms - last < 32 && last >= 0) return
  last = ms
  if (
    host.getBoundingClientRect().top > parent.innerHeight ||
    host.getBoundingClientRect().bottom < 0
  )
    return
  const progress = T.MathUtils.clamp(getProgress(), 0, 1)
  const i = progress < 0.16 ? 0 : progress < 0.36 ? 1 : 2
  if (index !== i) change(i)
  const enter = curve(progress, 0.11, 0.21)
  const edge = curve(progress, 0.31, 0.41)
  const cloud = 1 - enter
  const p = Math.max(0, (progress - 0.5) * 2)
  const zoom = curve(p, 0, 0.24)
  const open = curve(p, 0.19, 0.37)
  const split = curve(p, 0.37, 0.59)
  const spread = curve(p, 0.59, 0.84)
  const finish = curve(p, 0.84, 1)
  const fade =
    i === 0
      ? 1 - curve(progress, 0.1, 0.16)
      : i === 1
        ? curve(progress, 0.16, 0.22) * (1 - curve(progress, 0.3, 0.36))
        : curve(progress, 0.36, 0.42)
  const mediaFade = fade * (1 - curve(progress, 0.475, 0.555))
  const media = find('.media')
  media.style.opacity = mediaFade
  media.inert = mediaFade < 0.12
  media.style.transform =
    'translateY(' + (1 - mediaFade) * (i === 0 ? -30 : 25) + 'px)'
  svg.style.opacity = mediaFade
  const section = find('section')
  section.style.setProperty(
    '--wash',
    '#' +
      tint
        .copy(colors[0])
        .lerp(colors[1], enter)
        .lerp(colors[2], edge)
        .multiplyScalar(
          document.documentElement.classList.contains('dark') ? 0.033 : 1,
        )
        .getHexString(),
  )
  const step = p < 0.15 ? 0 : p < 0.38 ? 1 : p < 0.61 ? 2 : p < 0.87 ? 3 : 4
  if (step !== active) {
    active = step
    section.classList.toggle('detail', step > 0)
    if (i === 2) {
      find('label').textContent = step
        ? 'Edge.Robo  /  ' + steps[step][0]
        : '03 / ' + copy.items.edge.role
      find('h1').textContent = step ? steps[step][1] : 'Edge.Robo'
      find('p').textContent = step ? steps[step][2] : chapters[2][1]
    }
  }
  const distance = Math.min(
    ...[0.15, 0.38, 0.61, 0.87].map((stop) => Math.abs(p - stop)),
  )
  const opacity = 0.4 + 0.6 * fade * curve(distance, 0, 0.034)
  find('article').style.opacity = opacity
  find('article').style.marginTop = (1 - opacity) * 12 + 'px'
  find('i').style.width = 1 + 99 * progress + '%'
  find('#hint').textContent = zh
    ? progress > 0.98
      ? '↑ 重新组装'
      : '向下滚动 ↓'
    : progress > 0.98
      ? '↑ REASSEMBLE'
      : 'SCROLL ↓'
  if (!renderer) return
  find('#guide').textContent = zh
    ? p > 0.85
      ? '向上滚动，重新组装'
      : progress > 0.47
        ? 'ASR-SDM  /  结构分解'
        : '拖动旋转 · 点击放大图片'
    : p > 0.85
      ? 'Scroll up to reassemble'
      : progress > 0.47
        ? 'ASR-SDM  /  Exploded view'
        : 'Drag to rotate · Select an image to enlarge'
  const width = stage.clientWidth,
    height = stage.clientHeight
  const mobile = width < height * 1.15
  const span = 470 + 100 * open + 145 * spread + 35 * finish
  const across = mix(
    Math.max(1300, (870 * width) / height),
    mobile
      ? Math.max((span * width) / height, 390)
      : Math.max(span, (435 * width) / height),
    zoom,
  )
  camera.left = -across / 2
  camera.right = across / 2
  camera.top = (across * height) / width / 2
  camera.bottom = -camera.top
  camera.updateProjectionMatrix()
  const t = reduced ? 0 : ms * 0.001
  joints
    .slice(1)
    .forEach(
      (joint, k) =>
        (joint.rotation.z =
          rightAngle +
          0.22 * Math.sin(t * 0.7 + k * 2 + progress * 6) * (1 - zoom)),
    )
  rotors.forEach(
    (rotor, k) =>
      (rotor.rotation.z =
        ((k % 2 ? 1 : -1) * (t * 0.45 + progress * 6)) % (2 * Math.PI)),
  )
  const material = parts.screwdrive_segment_0.material
  material.emissive.setHex(0x005c53)
  material.emissiveIntensity =
    enter * (1 - edge) * (0.35 + 0.2 * Math.sin(3 * t))

  const center = mix(-10, -400, zoom) + 42 * spread
  body.rotation.set(
    0.1 * zoom,
    -1.28 + 0.38 * zoom - 0.35 * finish + (1 - zoom) * drag,
    0.12 + ((mobile ? -1.24 : 0.12) - 0.12) * zoom + 0.14 * split,
    'ZXY',
  )
  body.position.set(0, 0, -center).applyQuaternion(body.quaternion)
  body.position.y -= camera.top * 0.38 * cloud
  pieces.forEach((part, k) => part.position.copy(origins[k]))
  head.position.z -= 93 * open
  rotors[0].position.y += 123 * split
  rotors[1].position.y -= 123 * curve(p, 0.42, 0.62)
  rotors[0].rotation.z += split * 2.3
  rotors[1].rotation.z -= split * 2.3
  pieces[4].position.z += 32 * spread
  pieces[5].position.z += 93 * curve(p, 0.62, 0.82)
  pieces[6].position.z += 155 * curve(p, 0.65, 0.84)
  rear.position.z += 900 * curve(p, 0.12, 0.32)
  rear.visible = p < 0.32
  guideLine(0, head.position, origins[0], open)
  guideLine(1, origins[2], rotors[0].position, split)
  guideLine(2, origins[3], rotors[1].position, split)
  guideLine(3, origins[4], pieces[6].position, spread)
  renderer.render(scene, camera)
}
requestAnimationFrame(animate)
