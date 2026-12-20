<script setup lang="ts">
// The AmpRobo home page (docs/index.md and docs/zh/index.md).
// All copy lives in COPY below, one entry per locale; the template only reads `t`.
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useData, withBase } from 'vitepress'

type ProductId = 'cloud' | 'amp' | 'edge'
type ServiceId = 'product' | 'development' | 'solution'
type ModuleId =
  | 'perception'
  | 'planning'
  | 'control'
  | 'localization'
  | 'sensing'
  | 'map'
  | 'interface'
  | 'sensors'
  | 'robot'

const GITHUB = 'https://github.com/AmpRobo'
const DOCS = 'https://amprobo.github.io/amphix-doc/'
const EMAIL = 'michael.xiaoyu.wang@gmail.com'

const { lang } = useData()
const isZh = computed(() => lang.value === 'zh-CN')
const docsUrl = computed(() => (isZh.value ? `${DOCS}zh/` : DOCS))

/** A file in docs/public, e.g. img('products/edge-robo.png'). */
const img = (path: string) => withBase(`/img/${path}`)

const COPY = {
  en: {
    hero: {
      eyebrow: 'Amphibious Mobile Manipulator',
      subtitle: ['Amphibious snake-like robot', 'with a screw-drive mechanism'],
      lead:
        'Built on open-source robotics software, AmpRobo offers three core platforms, from cloud development to edge deployment, and puts amphibious robots to work on hull cleaning, dam inspection and pipeline inspection.',
      cta: { products: 'Explore Products', openSource: 'Open Source' },
      chips: ['Amphibious', 'Mobile manipulator'],
      lens: 'Close-up · camera head',
      robotAlt: 'The AmpRobo screw-drive amphibious robot',
      headAlt: 'Close-up of the robot head with its cameras',
    },
    open: {
      kicker: '01 / Open Source',
      title: 'A modular robotics software flow, from sensing to robot execution',
      lead: 'Every module of the stack is developed in the open on GitHub. Hover over or select a module to see what it does.',
      github: 'AmpRobo on GitHub →',
      docs: 'Developer docs →',
      diagram: 'Open-source robotics workflow',
      modules: {
        perception: ['Perception', 'Transforms sensor streams into a structured understanding of the environment, including obstacles, traversable space, semantic objects, and scene state.'],
        planning: ['Planning', 'Calculates a safe path for the intelligent robot along the desired route, using perception and map information to avoid objects and obstacles.'],
        control: ['Control', 'Converts planning information into precise robot commands such as steering, braking, acceleration, speed, and posture adjustments.'],
        localization: ['Localization', 'Estimates the robot position and orientation by combining map data, sensor observations, and motion feedback into a stable pose estimate.'],
        sensing: ['Sensing', 'Collects raw signals from cameras, lidar, inertial units, encoders, and other onboard devices, then prepares them for downstream modules.'],
        map: ['Map Data', 'Provides road, terrain, boundary, landmark, and route context so planning and localization modules can reason beyond the immediate sensor range.'],
        interface: ['Robot Interface', 'Converts control signals into commands according to the robot hardware characteristics, actuator limits, communication protocol, and safety rules.'],
        sensors: ['Sensors', 'Represents the physical sensing layer that observes the world and provides the measurements used by the robotics software stack.'],
        robot: ['Robot', 'Executes the final commands through its compute, drive, actuator, and safety systems, closing the loop between software decisions and motion.'],
      } as Record<ModuleId, [string, string]>,
    },
    products: {
      kicker: '02 / Products',
      title: 'Three platforms, from the cloud to the edge',
      lead: 'Built on open-source technologies, we offer three core platforms that form a complete autonomous driving ecosystem, from cloud-based development to edge deployment.',
      view: 'View image',
      items: {
        cloud: { role: 'Cloud platform', desc: 'A cloud-native platform designed to optimize development and operations, enabling efficient data processing, model training, and system management.' },
        amp: { role: 'Software platform', desc: "A scalable software platform based on AmpRobo's extensible robotic system, supporting modular development for diverse autonomous driving applications." },
        edge: { role: 'Reference platform', desc: 'A reference platform integrating sensors, computing, and software tools, providing a complete solution for prototyping and deploying autonomous systems.' },
      } as Record<ProductId, { role: string; desc: string }>,
    },
    services: {
      kicker: '03 / Services',
      title: 'From hardware to field work',
      tablist: 'Choose a service',
      tabs: { product: 'Product Service', development: 'Development Service', solution: 'Solution Service' } as Record<ServiceId, string>,
      prev: 'Previous',
      next: 'Next',
      slides: [
        ['Edge.Robo', ['The Edge.Robo reference platform: sensors, computing and software tools integrated, ready for prototyping and deployment.']],
        ['Development Service', ['For partners building their own underwater robot systems, Amp.Robo offers reference designs and software platforms that accelerate development.']],
        ['Hull Cleaning', ['Removal and recovery of attached marine growth such as oyster shells and barnacles.', 'Before-and-after cleaning comparison with video documentation.']],
        ['Dam Inspection', ['Close visual inspection of vertical and horizontal construction joints.', 'Crack dimension measurement.', 'Intake screen inspection.', 'Removal of submerged driftwood.', 'Gate door inspection.']],
        ['Pipeline Inspection', ['Close visual inspection of submerged sections.', 'Mooring line inspection.', 'Measurement of mooring line riser angles.', 'Subsea cable inspection.', 'Magnetic survey of buried cables.']],
      ] as [string, string[]][],
    },
    media: {
      kicker: '04 / Media',
      title: 'Honors, press, and highlights',
      close: 'Close',
      items: [
        ['National Natural Science Foundation of China', 'Bronze Award Winner at the China MBA Entrepreneurship Competition (National Finals).'],
        ['Tianfu Jiangxi Laboratory Technology Transfer Project', '“Rongpiao Cup – Jiaozi” Youth Innovation and Entrepreneurship Competition: Excellence Award.'],
        ['Shanxi Provincial Natural Science Foundation', '“Maker in China” SME Innovation and Entrepreneurship Competition (Sichuan Province): First Prize.'],
      ] as [string, string][],
    },
    contact: {
      kicker: '05 / Contact',
      title: 'Get in touch',
      lead: 'For products, development partnerships or field services, send us an email.',
      name: 'Contact',
      email: 'Email',
    },
    footer: {
      tagline: 'Amphibious mobile manipulators and open-source robotics software.',
      company: 'Company',
      openSource: 'Open source',
      contact: 'Contact',
      docs: 'Developer docs',
    },
  },
  zh: {
    hero: {
      eyebrow: '两栖移动作业机器人',
      subtitle: ['螺旋驱动的', '两栖蛇形机器人'],
      lead: 'AmpRobo 以开源机器人软件为基础，提供从云端开发到边缘部署的三大核心平台，并让两栖机器人在船体清洗、大坝检测和管道检测中落地作业。',
      cta: { products: '了解产品', openSource: '开源项目' },
      chips: ['水陆两栖', '移动作业'],
      lens: '特写 · 摄像头端',
      robotAlt: 'AmpRobo 螺旋驱动两栖机器人',
      headAlt: '机器人头部与摄像头特写',
    },
    open: {
      kicker: '01 / 开源',
      title: '模块化的机器人软件链路：从感知到执行',
      lead: '软件栈的每个模块都在 GitHub 上开源开发。悬停或点选模块，查看它的职责。',
      github: 'AmpRobo GitHub →',
      docs: '开发者文档 →',
      diagram: '开源机器人软件工作流',
      modules: {
        perception: ['感知', '把传感器数据流转化为对环境的结构化理解，包括障碍物、可通行区域、语义目标与场景状态。'],
        planning: ['规划', '结合感知与地图信息，为机器人沿期望路线计算安全路径，避开物体与障碍。'],
        control: ['控制', '把规划结果转化为精确的机器人指令，如转向、制动、加速、速度与姿态调整。'],
        localization: ['定位', '融合地图数据、传感器观测与运动反馈，估计机器人的位置与朝向，给出稳定的位姿。'],
        sensing: ['传感', '采集相机、激光雷达、惯性单元、编码器等机载设备的原始信号，并为下游模块做好预处理。'],
        map: ['地图数据', '提供道路、地形、边界、地标与路线等上下文，让规划与定位模块能超越传感器的即时视野进行推理。'],
        interface: ['机器人接口', '根据机器人硬件特性、执行器限制、通信协议与安全规则，把控制信号转换为具体指令。'],
        sensors: ['传感器', '代表观测世界的物理感知层，为机器人软件栈提供测量数据。'],
        robot: ['机器人', '通过计算、驱动、执行器与安全系统执行最终指令，打通软件决策到实际运动的闭环。'],
      } as Record<ModuleId, [string, string]>,
    },
    products: {
      kicker: '02 / 产品',
      title: '三大平台，从云端到边缘',
      lead: '我们基于开源技术提供三大核心平台，构成从云端开发到边缘部署的完整自动驾驶生态。',
      view: '查看图片',
      items: {
        cloud: { role: '云平台', desc: '云原生平台，优化开发与运维流程，支撑高效的数据处理、模型训练与系统管理。' },
        amp: { role: '软件平台', desc: '基于 AmpRobo 可扩展机器人系统的可伸缩软件平台，支持模块化开发，适配多样的自动驾驶应用。' },
        edge: { role: '参考平台', desc: '集成传感器、计算与软件工具的参考平台，为自主系统的原型开发与部署提供完整方案。' },
      } as Record<ProductId, { role: string; desc: string }>,
    },
    services: {
      kicker: '03 / 服务',
      title: '从硬件到现场作业',
      tablist: '选择服务',
      tabs: { product: '产品服务', development: '开发服务', solution: '解决方案' } as Record<ServiceId, string>,
      prev: '上一张',
      next: '下一张',
      slides: [
        ['Edge.Robo', ['Edge.Robo 参考平台：集成传感器、计算与软件工具，可直接用于原型开发与部署。']],
        ['开发服务', ['面向自研水下机器人系统的合作伙伴，Amp.Robo 提供参考设计与软件平台，加速开发进程。']],
        ['船体清洗', ['清除并回收牡蛎壳、藤壶等附着海洋生物。', '提供清洗前后对比与视频记录。']],
        ['大坝检测', ['垂直与水平施工缝近距离目视检查。', '裂缝尺寸测量。', '进水口拦污栅检查。', '清除水下漂木。', '闸门检查。']],
        ['管道检测', ['水下管段近距离目视检查。', '系泊缆检查。', '系泊缆立管角度测量。', '海底电缆检查。', '埋设电缆磁法探测。']],
      ] as [string, string[]][],
    },
    media: {
      kicker: '04 / 荣誉',
      title: '荣誉、报道与动态',
      close: '关闭',
      items: [
        ['国家自然科学基金', '中国 MBA 创业大赛（全国总决赛）铜奖。'],
        ['天府绛溪实验室科技成果转化项目', '“蓉漂杯·交子”青年创新创业大赛优秀奖。'],
        ['山西省自然科学基金', '“创客中国”中小企业创新创业大赛（四川赛区）一等奖。'],
      ] as [string, string][],
    },
    contact: {
      kicker: '05 / 联系我们',
      title: '与我们联系',
      lead: '产品咨询、合作开发或现场作业服务，欢迎发邮件联系我们。',
      name: '联系人',
      email: '邮箱',
    },
    footer: {
      tagline: '两栖移动作业机器人与开源机器人软件。',
      company: '公司',
      openSource: '开源',
      contact: '联系',
      docs: '开发者文档',
    },
  },
}

const t = computed(() => (isZh.value ? COPY.zh : COPY.en))

// ---------------------------------------------------------------- open source
// Node boxes in the 760 × 600 diagram space; the SVG lines below use the same space.
const MODULES: { id: ModuleId; x: number; y: number; w: number; h: number; shape?: 'circle' | 'wide' }[] = [
  { id: 'perception', x: 40, y: 40, w: 167, h: 58 },
  { id: 'planning', x: 285, y: 40, w: 190, h: 58 },
  { id: 'control', x: 553, y: 40, w: 167, h: 58 },
  { id: 'localization', x: 40, y: 220, w: 680, h: 58, shape: 'wide' },
  { id: 'sensing', x: 40, y: 400, w: 167, h: 58 },
  { id: 'map', x: 285, y: 400, w: 190, h: 58 },
  { id: 'interface', x: 553, y: 400, w: 167, h: 58 },
  { id: 'sensors', x: 80, y: 512, w: 88, h: 88, shape: 'circle' },
  { id: 'robot', x: 592, y: 512, w: 88, h: 88, shape: 'circle' },
]

// [from, to, path, bidirectional]
const LINES: [ModuleId, ModuleId, string, boolean?][] = [
  ['perception', 'planning', 'M207 69 H285'],
  ['planning', 'control', 'M475 69 H552'],
  ['map', 'perception', 'M333 458 V486 H8 V69 H40'],
  ['sensing', 'perception', 'M80 400 V98'],
  ['perception', 'planning', 'M124 98 V320 H470 V128 H428 V98', true],
  ['perception', 'control', 'M165 98 V150 H594 V98', true],
  ['sensing', 'planning', 'M160 400 V344 H300 V128 H333 V98'],
  ['localization', 'planning', 'M380 220 V98'],
  ['interface', 'control', 'M636 400 V98'],
  ['control', 'interface', 'M678 98 V400'],
  ['map', 'control', 'M428 458 V486 H744 V69 H720'],
  ['sensing', 'localization', 'M102 400 V278'],
  ['map', 'localization', 'M380 400 V278'],
  ['interface', 'localization', 'M594 400 V278'],
  ['sensors', 'sensing', 'M124 512 V458'],
  ['robot', 'interface', 'M636 512 V458', true],
]

const pct = (v: number, of: number) => `${(v / of) * 100}%`
const DETAIL_ORDER: ModuleId[] = ['perception', 'planning', 'control', 'localization', 'sensing', 'map', 'interface', 'sensors', 'robot']
const activeModule = ref<ModuleId>('control')
const lines = computed(() =>
  LINES.map(([from, to, d, both]) => {
    const lit = from === activeModule.value || to === activeModule.value
    return { d, both, lit, marker: lit ? 'url(#arb-arrow-lit)' : 'url(#arb-arrow)' }
  }),
)

// ---------------------------------------------------------------- products
const PRODUCTS: { id: ProductId; name: string; images: string[] }[] = [
  { id: 'cloud', name: 'Cloud.Robo', images: ['products/cloud-robo-1.png', 'products/cloud-robo-2.png'] },
  { id: 'amp', name: 'Amp.Robo', images: ['products/amp-robo.png'] },
  {
    id: 'edge',
    name: 'Edge.Robo',
    images: [
      'products/edge-robo.png',
      'products/edge-robo-1.png',
      'products/edge-robo-2.png',
      'products/edge-robo-3.png',
      'products/edge-robo-4.png',
      'products/edge-robo-5.png',
    ],
  },
]
const shown = ref<Record<ProductId, number>>({ cloud: 0, amp: 0, edge: 0 })

// ---------------------------------------------------------------- services
const SERVICE_ORDER: ServiceId[] = ['product', 'development', 'solution']
const SLIDES: { service: ServiceId; image: string }[] = [
  { service: 'product', image: 'products/edge-robo.png' },
  { service: 'development', image: 'products/amp-robo.png' },
  { service: 'solution', image: 'services/hull-cleaning.png' },
  { service: 'solution', image: 'services/dam-inspection.png' },
  { service: 'solution', image: 'services/pipeline-inspection.png' },
]
const slideIndex = ref(0)
const slide = computed(() => {
  const [title, items] = t.value.services.slides[slideIndex.value]
  return { ...SLIDES[slideIndex.value], title, items }
})
const photo = (image: string) => image.startsWith('services/')

function step(direction: number) {
  slideIndex.value = (slideIndex.value + direction + SLIDES.length) % SLIDES.length
}
function showService(id: ServiceId) {
  slideIndex.value = SLIDES.findIndex((s) => s.service === id)
}

// The carousel moves on by itself every few seconds, like the old site, except
// while the pointer or focus is on it, or when the visitor prefers reduced motion.
const paused = ref(false)
let timer: ReturnType<typeof setInterval> | undefined
let reducedMotion = false
function restart() {
  clearInterval(timer)
  if (!reducedMotion) timer = setInterval(() => !paused.value && step(1), 5000)
}
watch(slideIndex, restart)

// Arrow keys move between tabs, as the WAI-ARIA tabs pattern expects.
function onTabKey(e: KeyboardEvent) {
  const dir = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0
  if (!dir) return
  e.preventDefault()
  const current = SERVICE_ORDER.indexOf(slide.value.service)
  const next = SERVICE_ORDER[(current + dir + SERVICE_ORDER.length) % SERVICE_ORDER.length]
  showService(next)
  ;(document.getElementById(`arb-tab-${next}`) as HTMLElement | null)?.focus()
}

// ---------------------------------------------------------------- media
const MEDIA = ['media/mba-competition.jpg', 'media/honor-2.png', 'media/honor-3.png']

// One lightbox for the media items and the product galleries.
const dialog = ref<HTMLDialogElement | null>(null)
const lightbox = ref<{ src: string; title: string; text?: string } | null>(null)
function openLightbox(src: string, title: string, text?: string) {
  lightbox.value = { src, title, text }
  dialog.value?.showModal()
}
function onDialogClick(e: MouseEvent) {
  // A click on the backdrop (the dialog itself, outside its content) closes it
  if (e.target === dialog.value) dialog.value?.close()
}

onMounted(() => {
  reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  restart()
})
onBeforeUnmount(() => clearInterval(timer))

const year = new Date().getFullYear()
</script>

<template>
  <div class="arb">
    <!-- HERO -->
    <section id="top" class="arb-wrap arb-hero">
      <div class="arb-hero-text">
        <div class="arb-kicker arb-mono">{{ t.hero.eyebrow }}</div>
        <h1 class="arb-disp arb-h1">ASR-SDM</h1>
        <p class="arb-disp arb-subtitle">{{ t.hero.subtitle[0] }}<br />{{ t.hero.subtitle[1] }}</p>
        <p class="arb-lead">{{ t.hero.lead }}</p>
        <div class="arb-actions">
          <a class="arb-btn arb-btn-brand" href="#products">
            {{ t.hero.cta.products }}
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
          </a>
          <a class="arb-btn arb-btn-alt" href="#open-source">{{ t.hero.cta.openSource }}</a>
          <a class="arb-btn arb-btn-ghost" :href="GITHUB" target="_blank" rel="noreferrer">
            GitHub
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8" /></svg>
          </a>
        </div>
        <div class="arb-meta arb-mono">
          <a v-for="p in PRODUCTS" :key="p.id" :href="`#${p.id}`">{{ p.name }}</a>
        </div>
      </div>

      <!-- Spotlight: glow and rings behind the full robot, a close-up "lens" in the corner -->
      <div class="arb-hero-visual">
        <div class="arb-glow" aria-hidden="true" />
        <div class="arb-ring arb-ring-outer" aria-hidden="true" />
        <div class="arb-ring arb-ring-inner" aria-hidden="true" />
        <img class="arb-hero-robot" :src="img('hero/robot-full.webp')" :alt="t.hero.robotAlt" width="689" height="1415" fetchpriority="high" />
        <div class="arb-lens">
          <img :src="img('hero/robot-head.webp')" :alt="t.hero.headAlt" width="1002" height="1308" />
        </div>
        <span class="arb-chip arb-mono arb-chip-lens">{{ t.hero.lens }}</span>
        <span
          v-for="(chip, i) in t.hero.chips"
          :key="chip"
          :class="['arb-chip', 'arb-mono', `arb-chip-${i}`]"
        >{{ chip }}</span>
      </div>
    </section>

    <!-- 01 OPEN SOURCE -->
    <section id="open-source" class="arb-band arb-band-alt">
      <div class="arb-wrap arb-stack">
        <div class="arb-head-row">
          <header class="arb-head">
            <div class="arb-kicker arb-mono">{{ t.open.kicker }}</div>
            <h2 class="arb-disp arb-h2">{{ t.open.title }}</h2>
            <p class="arb-lead">{{ t.open.lead }}</p>
          </header>
          <div class="arb-head-links">
            <a class="arb-accent-link" :href="GITHUB" target="_blank" rel="noreferrer">{{ t.open.github }}</a>
            <a class="arb-accent-link" :href="docsUrl" target="_blank" rel="noreferrer">{{ t.open.docs }}</a>
          </div>
        </div>

        <div class="arb-flow">
          <div class="arb-flow-diagram" role="group" :aria-label="t.open.diagram">
            <svg class="arb-flow-lines" viewBox="0 0 760 600" preserveAspectRatio="none" aria-hidden="true">
              <defs>
                <!-- Two arrowheads: one for idle lines, one for lines touching the active module -->
                <marker id="arb-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
                  <path class="arb-arrow" d="M 0 0 L 10 5 L 0 10 z" />
                </marker>
                <marker id="arb-arrow-lit" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
                  <path class="arb-arrow lit" d="M 0 0 L 10 5 L 0 10 z" />
                </marker>
              </defs>
              <path
                v-for="l in lines"
                :key="l.d"
                :d="l.d"
                :class="['arb-line', { lit: l.lit }]"
                :marker-end="l.marker"
                :marker-start="l.both ? l.marker : undefined"
              />
            </svg>
            <button
              v-for="m in MODULES"
              :key="m.id"
              type="button"
              :class="['arb-module', m.shape && `arb-module-${m.shape}`, { active: activeModule === m.id }]"
              :style="{ left: pct(m.x, 760), top: pct(m.y, 600), width: pct(m.w, 760), height: pct(m.h, 600) }"
              :aria-pressed="activeModule === m.id"
              @mouseenter="activeModule = m.id"
              @focus="activeModule = m.id"
              @click="activeModule = m.id"
            >
              {{ t.open.modules[m.id][0] }}
            </button>
          </div>

          <ol class="arb-flow-detail" aria-live="polite">
            <li v-for="id in DETAIL_ORDER" :key="id" :class="{ active: activeModule === id }">
              <button type="button" class="arb-disp arb-flow-title" @click="activeModule = id">
                {{ t.open.modules[id][0] }}
              </button>
              <p v-if="activeModule === id" class="arb-flow-text">{{ t.open.modules[id][1] }}</p>
            </li>
          </ol>
        </div>
      </div>
    </section>

    <!-- 02 PRODUCTS -->
    <section id="products" class="arb-band">
      <div class="arb-wrap arb-stack">
        <header class="arb-head arb-head-wide">
          <div class="arb-kicker arb-mono">{{ t.products.kicker }}</div>
          <h2 class="arb-disp arb-h2">{{ t.products.title }}</h2>
          <p class="arb-lead">{{ t.products.lead }}</p>
        </header>
        <div class="arb-products">
          <article v-for="p in PRODUCTS" :id="p.id" :key="p.id" :class="['arb-card', `c-${p.id}`]">
            <button
              type="button"
              class="arb-photo"
              :aria-label="`${t.products.view}: ${p.name}`"
              @click="openLightbox(img(p.images[shown[p.id]]), p.name, t.products.items[p.id].desc)"
            >
              <img :src="img(p.images[shown[p.id]])" :alt="p.name" loading="lazy" />
            </button>
            <div v-if="p.images.length > 1" class="arb-thumbs">
              <button
                v-for="(src, i) in p.images"
                :key="src"
                type="button"
                :class="['arb-thumb', { active: shown[p.id] === i }]"
                :aria-label="`${p.name} ${i + 1} / ${p.images.length}`"
                :aria-pressed="shown[p.id] === i"
                @click="shown[p.id] = i"
              >
                <img :src="img(src)" alt="" loading="lazy" />
              </button>
            </div>
            <div>
              <div class="arb-card-role arb-mono">{{ t.products.items[p.id].role }}</div>
              <h3 class="arb-disp arb-card-name">{{ p.name }}</h3>
            </div>
            <p class="arb-card-desc">{{ t.products.items[p.id].desc }}</p>
          </article>
        </div>
      </div>
    </section>

    <!-- 03 SERVICES -->
    <section id="services" class="arb-band arb-band-alt">
      <div class="arb-wrap arb-stack">
        <header class="arb-head">
          <div class="arb-kicker arb-mono">{{ t.services.kicker }}</div>
          <h2 class="arb-disp arb-h2">{{ t.services.title }}</h2>
        </header>

        <div
          class="arb-services"
          @mouseenter="paused = true"
          @mouseleave="paused = false"
          @focusin="paused = true"
          @focusout="paused = false"
        >
          <div class="arb-services-text">
            <div class="arb-tabs" role="tablist" :aria-label="t.services.tablist" @keydown="onTabKey">
              <button
                v-for="id in SERVICE_ORDER"
                :id="`arb-tab-${id}`"
                :key="id"
                type="button"
                role="tab"
                :class="['arb-tab', 'arb-disp', { active: slide.service === id }]"
                :aria-selected="slide.service === id"
                aria-controls="arb-service-panel"
                :tabindex="slide.service === id ? 0 : -1"
                @click="showService(id)"
              >
                {{ t.services.tabs[id] }}
              </button>
            </div>

            <div id="arb-service-panel" class="arb-service-panel" role="tabpanel" :aria-labelledby="`arb-tab-${slide.service}`" aria-live="polite">
              <h3 class="arb-disp arb-service-title">{{ slide.title }}</h3>
              <ul class="arb-points">
                <li v-for="item in slide.items" :key="item"><span class="arb-dot" aria-hidden="true" />{{ item }}</li>
              </ul>
            </div>

            <div class="arb-carousel-nav">
              <button type="button" class="arb-round" :aria-label="t.services.prev" @click="step(-1)">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M15 6l-6 6 6 6" /></svg>
              </button>
              <div class="arb-dots" aria-hidden="true">
                <span v-for="(s, i) in SLIDES" :key="i" :class="{ active: slideIndex === i }" />
              </div>
              <button type="button" class="arb-round" :aria-label="t.services.next" @click="step(1)">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M9 6l6 6-6 6" /></svg>
              </button>
            </div>
          </div>

          <div :class="['arb-service-image', { 'is-photo': photo(slide.image) }]">
            <Transition name="arb-fade" mode="out-in">
              <img :key="slide.image" :src="img(slide.image)" :alt="slide.title" />
            </Transition>
          </div>
        </div>
      </div>
    </section>

    <!-- 04 MEDIA -->
    <section id="media" class="arb-band">
      <div class="arb-wrap arb-stack">
        <header class="arb-head">
          <div class="arb-kicker arb-mono">{{ t.media.kicker }}</div>
          <h2 class="arb-disp arb-h2">{{ t.media.title }}</h2>
        </header>
        <div class="arb-media">
          <button
            v-for="([title, text], i) in t.media.items"
            :key="MEDIA[i]"
            type="button"
            class="arb-media-card"
            @click="openLightbox(img(MEDIA[i]), title, text)"
          >
            <span class="arb-media-img"><img :src="img(MEDIA[i])" :alt="title" loading="lazy" /></span>
            <span class="arb-media-body">
              <span class="arb-disp arb-media-title">{{ title }}</span>
              <span class="arb-media-text">{{ text }}</span>
            </span>
          </button>
        </div>
      </div>
    </section>

    <!-- 05 CONTACT -->
    <section id="contact" class="arb-band arb-band-alt">
      <div class="arb-wrap arb-contact">
        <header class="arb-head">
          <div class="arb-kicker arb-mono">{{ t.contact.kicker }}</div>
          <h2 class="arb-disp arb-h2">{{ t.contact.title }}</h2>
          <p class="arb-lead">{{ t.contact.lead }}</p>
        </header>
        <address class="arb-contact-card">
          <div>
            <span class="arb-contact-label">{{ t.contact.name }}</span>
            <span class="arb-contact-value">Xiaoyu Wang</span>
          </div>
          <div>
            <span class="arb-contact-label">{{ t.contact.email }}</span>
            <a class="arb-contact-value arb-contact-link" :href="`mailto:${EMAIL}`">{{ EMAIL }}</a>
          </div>
          <div>
            <span class="arb-contact-label">GitHub</span>
            <a class="arb-contact-value arb-contact-link" :href="GITHUB" target="_blank" rel="noreferrer">github.com/AmpRobo</a>
          </div>
        </address>
      </div>
    </section>

    <!-- FOOTER -->
    <footer class="arb-footer">
      <div class="arb-wrap arb-footer-inner">
        <div class="arb-footer-brand">
          <span class="arb-footer-logo">
            <img :src="withBase('/logo.png')" alt="" width="36" height="26" />
            <span class="arb-disp arb-footer-name">AmpRobo</span>
          </span>
          <span class="arb-footer-tag">{{ t.footer.tagline }}</span>
          <span class="arb-footer-copy">© {{ year }} AmpRobo</span>
        </div>
        <div class="arb-footer-cols">
          <div>
            <span class="arb-footer-h">{{ t.footer.company }}</span>
            <a href="#products">{{ t.products.kicker.split(' / ')[1] }}</a>
            <a href="#services">{{ t.services.kicker.split(' / ')[1] }}</a>
            <a href="#media">{{ t.media.kicker.split(' / ')[1] }}</a>
          </div>
          <div>
            <span class="arb-footer-h">{{ t.footer.openSource }}</span>
            <a :href="GITHUB" target="_blank" rel="noreferrer">GitHub</a>
            <a :href="docsUrl" target="_blank" rel="noreferrer">{{ t.footer.docs }}</a>
          </div>
          <div>
            <span class="arb-footer-h">{{ t.footer.contact }}</span>
            <a :href="`mailto:${EMAIL}`">Email</a>
          </div>
        </div>
      </div>
    </footer>

    <!-- LIGHTBOX -->
    <dialog ref="dialog" class="arb-dialog" :aria-label="lightbox?.title" @click="onDialogClick">
      <div v-if="lightbox" class="arb-dialog-body">
        <img :src="lightbox.src" :alt="lightbox.title" />
        <div class="arb-dialog-text">
          <div>
            <div class="arb-disp arb-dialog-title">{{ lightbox.title }}</div>
            <p v-if="lightbox.text">{{ lightbox.text }}</p>
          </div>
          <button type="button" class="arb-btn arb-btn-alt" autofocus @click="dialog?.close()">{{ t.media.close }}</button>
        </div>
      </div>
    </dialog>
  </div>
</template>

<style scoped>
/* ---------------------------------------------------------------------------
   Tokens. Surfaces follow VitePress's light / dark palette; the accent and the
   three product colors come from the AmpRobo logo, with a light and a dark shade
   so text keeps its contrast.
   ------------------------------------------------------------------------- */
.arb {
  --arb-accent: #0077be;
  --arb-accent-fill: #0077be;
  --arb-accent-hover: #00669f;
  --arb-on-accent: #fff;
  --arb-green: #6b8500;
  --arb-cloud: #0369a1;
  --arb-amp: #4d7c0f;
  --arb-edge: #0f766e;
  --arb-surface: var(--vp-c-bg-soft);
  --arb-line: var(--vp-c-divider);
  /* Product photos have transparent or white backgrounds: keep them on a light stage */
  --arb-stage: linear-gradient(160deg, #f4f8fb, #dfe9f1);
  --arb-display: 'Space Grotesk', var(--vp-font-family-base);

  color: var(--vp-c-text-1);
  background: var(--vp-c-bg);
  line-height: 1.6;
}

:global(.dark) .arb {
  --arb-accent: #38bdf8;
  --arb-accent-fill: #38bdf8;
  --arb-accent-hover: #7dd3fc;
  --arb-on-accent: #04121c;
  --arb-green: #a3c43a;
  --arb-cloud: #38bdf8;
  --arb-amp: #a3c43a;
  --arb-edge: #2dd4bf;
  --arb-stage: linear-gradient(160deg, #dfe8f0, #b8c8d6);
}

:global(.dark) .arb-card,
:global(.dark) .arb-contact-card,
:global(.dark) .arb-media-card { background: var(--vp-c-bg-soft); }

.c-cloud { --c: var(--arb-cloud); }
.c-amp { --c: var(--arb-amp); }
.c-edge { --c: var(--arb-edge); }

.arb-disp { font-family: var(--arb-display); }
.arb-mono { font-family: var(--vp-font-family-mono); }

.arb-wrap {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 32px;
}

.arb-band { border-top: 1px solid var(--arb-line); scroll-margin-top: var(--vp-nav-height); }
.arb-band-alt { background: var(--vp-c-bg-alt); }
.arb-band > .arb-wrap { padding-top: 96px; padding-bottom: 96px; }

.arb-stack { display: flex; flex-direction: column; gap: 48px; }
.arb-head { display: flex; flex-direction: column; gap: 12px; max-width: 680px; }
.arb-head-wide { max-width: 860px; }
.arb-head-row { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-end; gap: 16px 32px; }
.arb-head-links { display: flex; flex-wrap: wrap; gap: 0 24px; }

.arb-kicker { font-size: 13px; letter-spacing: 1.5px; color: var(--arb-accent); }
.arb-h1 {
  font-size: clamp(56px, 11vw, 96px);
  line-height: 0.95;
  font-weight: 700;
  letter-spacing: -3px;
  background: linear-gradient(120deg, var(--arb-accent) 30%, var(--arb-green));
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  padding-bottom: 6px;
}
.arb-h2 { font-size: clamp(30px, 5vw, 44px); line-height: 1.15; font-weight: 700; text-wrap: balance; }
.arb-subtitle { font-size: clamp(22px, 3.2vw, 30px); line-height: 1.25; font-weight: 600; }
.arb-lead { max-width: 580px; font-size: 17px; color: var(--vp-c-text-2); }

a, button { transition: color 0.2s, border-color 0.2s, background-color 0.2s, opacity 0.2s; }
button { font: inherit; color: inherit; }

.arb-accent-link { display: inline-flex; align-items: center; min-height: 44px; font-weight: 600; color: var(--arb-accent); }
.arb-accent-link:hover { text-decoration: underline; }

/* ---------------------------------------------------------------- hero */
.arb-hero {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 56px;
  padding-top: 72px;
  padding-bottom: 96px;
}
.arb-hero-text {
  flex: 1 1 460px;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 24px;
}
.arb-hero-text .arb-kicker { text-transform: uppercase; }

.arb-actions { display: flex; flex-wrap: wrap; gap: 12px; padding-top: 8px; }
.arb-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  height: 48px;
  padding: 0 24px;
  border-radius: 10px;
  font-weight: 600;
  cursor: pointer;
}
.arb-btn-brand { background: var(--arb-accent-fill); color: var(--arb-on-accent); }
.arb-btn-brand:hover { background: var(--arb-accent-hover); }
.arb-btn-alt { border: 1px solid var(--arb-line); background: var(--arb-surface); font-weight: 500; }
.arb-btn-alt:hover { border-color: var(--arb-accent); }
.arb-btn-ghost { padding: 0 16px; color: var(--vp-c-text-2); font-weight: 500; }
.arb-btn-ghost:hover { color: var(--vp-c-text-1); }

.arb-meta { display: flex; flex-wrap: wrap; gap: 8px 20px; padding-top: 8px; font-size: 13px; color: var(--vp-c-text-2); }
.arb-meta a:hover { color: var(--arb-accent); }

.arb-hero-visual {
  position: relative;
  flex: 1 1 420px;
  min-width: 0;
  max-width: 540px;
  height: 560px;
  margin: 0 auto;
}
.arb-glow {
  position: absolute;
  inset: 12%;
  border-radius: 50%;
  background: radial-gradient(circle at 40% 40%, rgba(0, 119, 190, 0.28), rgba(148, 173, 0, 0.18) 55%, transparent 72%);
  filter: blur(40px);
}
:global(.dark) .arb-glow {
  background: radial-gradient(circle at 40% 40%, rgba(56, 189, 248, 0.55), rgba(148, 173, 0, 0.25) 55%, transparent 72%);
}
.arb-ring {
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  border-radius: 50%;
}
.arb-ring-outer { width: 480px; height: 480px; border: 1px solid var(--arb-line); }
.arb-ring-inner { width: 380px; height: 380px; border: 1px dashed color-mix(in srgb, var(--arb-accent) 45%, transparent); }
.arb-hero-robot {
  position: absolute;
  left: 50%;
  top: 2%;
  height: 96%;
  width: auto;
  max-width: none;
  translate: -72% 0;
  filter: drop-shadow(0 30px 30px rgba(0, 40, 70, 0.3));
  animation: arb-float 7s ease-in-out infinite;
}
/* A thin rim light keeps the black body readable on the dark page */
:global(.dark) .arb-hero-robot {
  filter: drop-shadow(0 0 1px rgba(255, 255, 255, 0.55)) drop-shadow(0 0 12px rgba(56, 189, 248, 0.35)) drop-shadow(0 30px 30px rgba(0, 0, 0, 0.35));
}
@keyframes arb-float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-8px); }
}
.arb-lens {
  position: absolute;
  right: -2%;
  bottom: 12%;
  width: 200px;
  height: 200px;
  border-radius: 50%;
  overflow: hidden;
  /* grey stage: softer than white, still light enough for the black head */
  background: radial-gradient(circle at 50% 35%, #d5dbe1 0%, #b3bcc5 60%, #97a2ad 100%);
  border: 3px solid var(--vp-c-bg);
  outline: 2px solid var(--arb-accent);
  box-shadow: 0 24px 50px -20px rgba(0, 0, 0, 0.6);
}
/*
  Frame the camera end of the head: a 900 × 900 window of the 1002 × 1308
  image, from x = -120 and y = 440, so the whole head and its cameras sit
  in the middle of the lens.
*/
.arb-lens img {
  position: absolute;
  left: 13.33%;
  top: -48.89%;
  width: 111.33%;
  max-width: none;
  height: auto;
}
:global(.dark) .arb-lens {
  background: radial-gradient(circle at 50% 35%, #8b96a2 0%, #6b7683 60%, #525c68 100%);
}
.arb-chip {
  position: absolute;
  padding: 4px 12px;
  border-radius: 999px;
  border: 1px solid color-mix(in srgb, var(--arb-accent) 35%, transparent);
  background: color-mix(in srgb, var(--arb-accent) 12%, var(--vp-c-bg));
  color: var(--arb-accent);
  font-size: 12px;
  white-space: nowrap;
}
/* sits on the lens's lower edge: same bottom as .arb-lens */
.arb-chip-lens { right: 4px; bottom: 12%; translate: 0 50%; background: var(--vp-c-bg); }
.arb-chip-0 { left: 2%; top: 30%; }
.arb-chip-1 {
  left: 58%;
  top: 22%;
  color: var(--arb-green);
  border-color: color-mix(in srgb, var(--arb-green) 40%, transparent);
  background: color-mix(in srgb, var(--arb-green) 12%, var(--vp-c-bg));
}

/* --------------------------------------------------------- open source */
.arb-flow {
  display: grid;
  grid-template-columns: minmax(0, 1.4fr) minmax(260px, 0.8fr);
  gap: 48px;
  align-items: center;
}
.arb-flow-diagram {
  position: relative;
  width: 100%;
  aspect-ratio: 760 / 600;
}
.arb-flow-lines { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; }
.arb-arrow { fill: var(--vp-c-text-3); }
.arb-arrow.lit { fill: var(--arb-accent); }
.arb-line {
  fill: none;
  stroke: var(--vp-c-text-3);
  stroke-opacity: 0.55;
  stroke-width: 1.6;
  stroke-linecap: round;
  stroke-linejoin: round;
  vector-effect: non-scaling-stroke;
  transition: stroke 0.2s, stroke-opacity 0.2s;
}
.arb-line.lit { stroke: var(--arb-accent); stroke-opacity: 1; stroke-width: 2; }

.arb-module {
  position: absolute;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 6px;
  border: 1.5px solid var(--vp-c-text-2);
  border-radius: 10px;
  background: var(--vp-c-bg-alt);
  font-family: var(--arb-display);
  font-size: clamp(10px, 1.2vw, 13px);
  font-weight: 700;
  letter-spacing: 1px;
  line-height: 1.2;
  text-align: center;
  text-transform: uppercase;
  cursor: pointer;
}
/* transparent so the lines that cross Localization stay visible */
.arb-module-wide { background: transparent; }
.arb-module-circle { border-radius: 50%; }
.arb-module:hover,
.arb-module:focus-visible,
.arb-module.active {
  border-color: var(--arb-accent-fill);
  background: var(--arb-accent-fill);
  color: var(--arb-on-accent);
  box-shadow: 0 10px 24px -8px color-mix(in srgb, var(--arb-accent) 60%, transparent);
  outline: none;
}

.arb-flow-detail { display: flex; flex-direction: column; border-left: 1px solid var(--arb-line); }
.arb-flow-detail li { padding: 2px 0 2px 20px; border-left: 2px solid transparent; margin-left: -1px; }
.arb-flow-detail li.active { border-left-color: var(--arb-accent); padding-top: 10px; padding-bottom: 12px; }
.arb-flow-title {
  min-height: 36px;
  font-size: 16px;
  font-weight: 600;
  text-align: left;
  color: var(--vp-c-text-3);
  cursor: pointer;
}
.arb-flow-title:hover { color: var(--vp-c-text-1); }
.arb-flow-detail li.active .arb-flow-title { font-size: 22px; font-weight: 700; color: var(--vp-c-text-1); }
.arb-flow-text { font-size: 15px; color: var(--vp-c-text-2); animation: arb-rise 0.25s ease; }

@keyframes arb-rise {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: none; }
}

/* -------------------------------------------------------- products */
.arb-products {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 320px), 1fr));
  gap: 20px;
}
.arb-card {
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 20px 20px 28px;
  border-radius: 16px;
  border: 1px solid var(--arb-line);
  background: var(--vp-c-bg);
  scroll-margin-top: calc(var(--vp-nav-height) + 24px);
}
.arb-photo {
  display: block;
  aspect-ratio: 4 / 3;
  border-radius: 12px;
  background: var(--arb-stage);
  overflow: hidden;
  cursor: zoom-in;
}
.arb-photo img { width: 100%; height: 100%; padding: 16px; object-fit: contain; transition: transform 0.35s ease; }
.arb-photo:hover img { transform: scale(1.04); }
.arb-thumbs { display: flex; flex-wrap: wrap; gap: 8px; }
.arb-thumb {
  width: 52px;
  height: 40px;
  padding: 3px;
  border-radius: 8px;
  border: 1.5px solid var(--arb-line);
  background: var(--arb-stage);
  cursor: pointer;
}
.arb-thumb img { width: 100%; height: 100%; object-fit: contain; }
.arb-thumb:hover { border-color: var(--vp-c-text-3); }
.arb-thumb.active { border-color: var(--c); }
.arb-card-role { font-size: 12px; letter-spacing: 1px; text-transform: uppercase; color: var(--c); }
.arb-card-name { font-size: 26px; font-weight: 700; line-height: 1.3; }
.arb-card-desc { font-size: 15px; color: var(--vp-c-text-2); }

/* -------------------------------------------------------- services */
.arb-services {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: 48px;
  /* not stretch: a stretched row height would widen the 4:3 image past its column */
  align-items: center;
}
.arb-services-text { display: flex; flex-direction: column; gap: 28px; }
.arb-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
  padding: 6px;
  border-radius: 12px;
  border: 1px solid var(--arb-line);
  background: var(--vp-c-bg);
  align-self: flex-start;
}
:global(.dark) .arb-tabs { background: var(--vp-c-bg-soft); }
.arb-tab {
  min-height: 40px;
  padding: 0 14px;
  border-radius: 8px;
  white-space: nowrap;
  font-size: 14px;
  font-weight: 600;
  color: var(--vp-c-text-2);
  cursor: pointer;
}
.arb-tab:hover { color: var(--vp-c-text-1); }
.arb-tab.active { background: var(--arb-accent-fill); color: var(--arb-on-accent); }

.arb-service-panel { flex: 1; display: flex; flex-direction: column; gap: 16px; min-height: 220px; }
.arb-service-title { font-size: 28px; font-weight: 700; }
.arb-points { display: flex; flex-direction: column; gap: 10px; font-size: 15px; color: var(--vp-c-text-2); }
.arb-points li { display: flex; gap: 12px; align-items: flex-start; }
.arb-dot { flex: none; width: 6px; height: 6px; margin-top: 10px; border-radius: 2px; background: var(--arb-accent); }

.arb-carousel-nav { display: flex; align-items: center; gap: 16px; }
.arb-round {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  border: 1px solid var(--arb-line);
  background: var(--vp-c-bg);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}
.arb-round:hover { border-color: var(--arb-accent); color: var(--arb-accent); }
.arb-dots { display: flex; gap: 6px; }
.arb-dots span { width: 8px; height: 8px; border-radius: 4px; background: var(--arb-line); transition: width 0.25s, background-color 0.25s; }
:global(.dark) .arb-dots span { background: var(--vp-c-gray-2); }
.arb-dots span.active { width: 24px; background: var(--arb-accent); }

.arb-service-image {
  position: relative;
  aspect-ratio: 4 / 3;
  border-radius: 16px;
  overflow: hidden;
  background: var(--arb-stage);
}
.arb-service-image img { width: 100%; height: 100%; padding: 32px; object-fit: contain; }
.arb-service-image.is-photo img { padding: 0; object-fit: cover; }

.arb-fade-enter-active,
.arb-fade-leave-active { transition: opacity 0.3s ease; }
.arb-fade-enter-from,
.arb-fade-leave-to { opacity: 0; }

/* ------------------------------------------------------------ media */
.arb-media {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 300px), 1fr));
  gap: 20px;
}
.arb-media-card {
  display: flex;
  flex-direction: column;
  border-radius: 16px;
  border: 1px solid var(--arb-line);
  background: var(--vp-c-bg);
  overflow: hidden;
  text-align: left;
  cursor: zoom-in;
}
.arb-media-card:hover { border-color: var(--arb-accent); }
.arb-media-img { display: block; aspect-ratio: 4 / 3; overflow: hidden; background: var(--arb-stage); }
.arb-media-img img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.35s ease; }
.arb-media-card:hover .arb-media-img img { transform: scale(1.04); }
.arb-media-body { display: flex; flex-direction: column; gap: 8px; padding: 20px 22px 24px; }
.arb-media-title { font-size: 17px; font-weight: 700; line-height: 1.35; }
.arb-media-text { font-size: 14px; color: var(--vp-c-text-2); }

/* ---------------------------------------------------------- contact */
.arb-contact { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 40px; }
.arb-contact-card {
  flex: 0 1 460px;
  display: flex;
  flex-direction: column;
  border-radius: 16px;
  border: 1px solid var(--arb-line);
  background: var(--vp-c-bg);
  font-style: normal;
}
.arb-contact-card > div { display: flex; flex-direction: column; gap: 2px; padding: 18px 24px; }
.arb-contact-card > div + div { border-top: 1px solid var(--arb-line); }
.arb-contact-label { font-size: 12px; color: var(--vp-c-text-2); }
.arb-contact-value { font-size: 16px; font-weight: 600; overflow-wrap: anywhere; }
.arb-contact-link { color: var(--arb-accent); }
.arb-contact-link:hover { text-decoration: underline; }

/* ----------------------------------------------------------- footer */
.arb-footer { border-top: 1px solid var(--arb-line); background: var(--vp-c-bg); }
.arb-footer-inner {
  padding-top: 56px;
  padding-bottom: 56px;
  display: flex;
  flex-wrap: wrap;
  gap: 40px;
  justify-content: space-between;
}
.arb-footer-brand { display: flex; flex-direction: column; gap: 10px; max-width: 340px; }
.arb-footer-logo { display: flex; align-items: center; gap: 10px; }
.arb-footer-name { font-size: 20px; font-weight: 700; }
.arb-footer-tag { font-size: 14px; color: var(--vp-c-text-2); }
.arb-footer-copy { font-size: 13px; color: var(--vp-c-text-3); }
.arb-footer-cols { display: flex; flex-wrap: wrap; gap: 56px; font-size: 14px; }
.arb-footer-cols > div { display: flex; flex-direction: column; gap: 10px; }
.arb-footer-cols a:hover { color: var(--arb-accent); }
.arb-footer-h { font-size: 12px; color: var(--vp-c-text-2); }

/* ---------------------------------------------------------- lightbox */
.arb-dialog {
  width: min(960px, calc(100vw - 32px));
  max-height: calc(100vh - 32px);
  padding: 0;
  border: 1px solid var(--arb-line);
  border-radius: 16px;
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
}
.arb-dialog::backdrop { background: rgba(4, 10, 16, 0.72); }
.arb-dialog-body { display: flex; flex-direction: column; }
.arb-dialog-body img { width: 100%; max-height: calc(100vh - 200px); object-fit: contain; background: var(--arb-stage); }
.arb-dialog-text { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 16px; padding: 20px 24px; }
.arb-dialog-title { font-size: 19px; font-weight: 700; }
.arb-dialog-text p { font-size: 14px; color: var(--vp-c-text-2); }

/* ------------------------------------------------------- small screens */
@media (max-width: 960px) {
  .arb-flow,
  .arb-services { grid-template-columns: minmax(0, 1fr); }
  .arb-service-panel { min-height: 0; }
  .arb-service-image { order: -1; }
}

@media (max-width: 640px) {
  .arb-wrap { padding: 0 20px; }
  .arb-band > .arb-wrap { padding-top: 64px; padding-bottom: 64px; }
  .arb-hero { padding-top: 40px; padding-bottom: 64px; gap: 24px; }

  .arb-hero-visual { height: 400px; }
  .arb-ring-outer { width: 340px; height: 340px; }
  .arb-ring-inner { width: 270px; height: 270px; }
  .arb-lens { width: 140px; height: 140px; }
  .arb-chip { font-size: 11px; }

  /* The diagram becomes a grid of module buttons; the lines need more room than a phone has */
  .arb-flow-diagram {
    aspect-ratio: auto;
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 8px;
  }
  .arb-flow-lines { display: none; }
  .arb-module,
  .arb-module-wide,
  .arb-module-circle {
    position: static;
    width: auto !important;
    height: 48px !important;
    border-radius: 10px;
    border-style: solid;
    background: var(--vp-c-bg-alt);
    font-size: 10px;
    letter-spacing: 0.4px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .arb *, .arb *::before, .arb *::after { animation: none !important; transition: none !important; }
}
</style>
