import type { PropType, VNode } from 'vue'
import { Comment, defineComponent, Fragment, h, onBeforeUnmount, onMounted, ref, useId } from 'vue'

/**
 * 轻量 Unovis 兼容层（只服务 dashboard-01 的 ChartAreaInteractive）：
 * - 不引入 @unovis/vue / @unovis/ts（依赖链太重，i3 装不下）
 * - 用原生 SVG 实现官网该卡片实际用到的 VisXYContainer / VisArea / VisLine / VisAxis，
 *   以及 ChartCrosshair / ChartTooltip 的最小占位实现
 * - 额外补了悬停十字线 + 跟随提示，尽量保留“交互面积图”的手感
 */

type Accessor = (d: any, i: number) => any
type ColorProp = string | string[] | ((d: any, i: number) => string)

interface XYPoint {
  x: number
  y: number
}

function getProp(props: Record<string, any> | null | undefined, ...keys: string[]) {
  if (!props)
    return undefined
  for (const key of keys) {
    if (props[key] !== undefined)
      return props[key]
  }
  return undefined
}

function flattenVNodes(nodes: VNode[]): VNode[] {
  const out: VNode[] = []
  for (const node of nodes) {
    if (node.type === Fragment && Array.isArray(node.children))
      out.push(...flattenVNodes(node.children as VNode[]))
    else if (node.type !== Comment)
      out.push(node)
  }
  return out
}

function vnodeName(vnode: VNode) {
  const type = vnode.type as any
  return type?.name ?? type?.__name ?? ''
}

function smoothPath(points: XYPoint[]) {
  if (points.length === 0)
    return ''
  if (points.length === 1)
    return `M${points[0]!.x.toFixed(2)} ${points[0]!.y.toFixed(2)}`
  if (points.length === 2)
    return `M${points[0]!.x.toFixed(2)} ${points[0]!.y.toFixed(2)} L${points[1]!.x.toFixed(2)} ${points[1]!.y.toFixed(2)}`

  let d = `M${points[0]!.x.toFixed(2)} ${points[0]!.y.toFixed(2)}`
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i - 1] ?? points[i]!
    const p1 = points[i]!
    const p2 = points[i + 1]!
    const p3 = points[i + 2] ?? p2
    const cp1x = p1.x + (p2.x - p0.x) / 6
    const cp1y = p1.y + (p2.y - p0.y) / 6
    const cp2x = p2.x - (p3.x - p1.x) / 6
    const cp2y = p2.y - (p3.y - p1.y) / 6
    d += ` C${cp1x.toFixed(2)} ${cp1y.toFixed(2)}, ${cp2x.toFixed(2)} ${cp2y.toFixed(2)}, ${p2.x.toFixed(2)} ${p2.y.toFixed(2)}`
  }
  return d
}

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value))
}

function formatYTick(value: number) {
  if (Number.isInteger(value))
    return value.toLocaleString('en-US')
  return value.toFixed(1)
}

function useElementSize() {
  const el = ref<HTMLElement | null>(null)
  const width = ref(640)
  const height = ref(250)
  let observer: ResizeObserver | null = null

  onMounted(() => {
    const target = el.value
    if (!target)
      return
    const update = () => {
      const rect = target.getBoundingClientRect()
      if (rect.width > 0)
        width.value = Math.max(120, Math.round(rect.width))
      if (rect.height > 0)
        height.value = Math.max(80, Math.round(rect.height))
    }
    update()
    if (typeof ResizeObserver !== 'undefined') {
      observer = new ResizeObserver(update)
      observer.observe(target)
    }
  })

  onBeforeUnmount(() => observer?.disconnect())

  return { el, width, height }
}

function resolveColor(colorProp: ColorProp | undefined, dataItem: any, seriesIndex: number, fallback = 'var(--chart-2)') {
  if (typeof colorProp === 'function')
    return colorProp(dataItem, seriesIndex) || fallback
  if (Array.isArray(colorProp))
    return colorProp[seriesIndex % Math.max(1, colorProp.length)] || fallback
  if (typeof colorProp === 'string' && colorProp)
    return colorProp
  return fallback
}

const sharedSeriesProps = {
  x: { type: Function as PropType<Accessor>, default: undefined },
  y: { type: [Function, Array] as PropType<Accessor | Accessor[]>, default: () => [] },
  color: { type: [Function, Array, String] as PropType<ColorProp>, default: undefined },
}

export const VisArea = defineComponent({
  name: 'VisArea',
  props: {
    ...sharedSeriesProps,
    opacity: { type: Number, default: 0.25 },
  },
  setup: () => () => null,
})

export const VisLine = defineComponent({
  name: 'VisLine',
  props: {
    ...sharedSeriesProps,
    lineWidth: { type: Number, default: 2 },
  },
  setup: () => () => null,
})

export const VisAxis = defineComponent({
  name: 'VisAxis',
  props: {
    type: { type: String as PropType<'x' | 'y'>, default: 'x' },
    x: { type: Function as PropType<Accessor>, default: undefined },
    tickLine: { type: Boolean, default: true },
    domainLine: { type: Boolean, default: true },
    gridLine: { type: Boolean, default: true },
    numTicks: { type: Number, default: 5 },
    tickFormat: { type: Function as PropType<(value: any, index: number) => string>, default: undefined },
  },
  setup: () => () => null,
})

export const VisCrosshair = defineComponent({
  name: 'VisCrosshair',
  props: {
    template: { type: [Function, String] as PropType<((data: any, x: any) => string) | string>, default: undefined },
    color: { type: [Function, Array, String] as PropType<ColorProp>, default: undefined },
  },
  setup: () => () => null,
})

export const VisTooltip = defineComponent({
  name: 'VisTooltip',
  setup: () => () => null,
})

export const VisXYContainer = defineComponent({
  name: 'VisXYContainer',
  props: {
    data: { type: Array as PropType<any[]>, default: () => [] },
    margin: { type: Object as PropType<Record<string, number>>, default: () => ({}) },
    svgDefs: { type: String, default: '' },
    yDomain: { type: Array as PropType<number[]>, default: undefined },
  },
  setup(props, { slots }) {
    const { el, width, height } = useElementSize()
    const hoverIndex = ref<number | null>(null)
    const clipId = `vis-clip-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

    // 供 pointermove 做最近点换算；在每次 render 时更新
    let layoutXs: number[] = []
    let layoutWidth = 0
    let layoutX0 = 0
    let layoutX1 = 0

    function handlePointerMove(event: PointerEvent) {
      const target = event.currentTarget as SVGSVGElement | null
      if (!target || layoutXs.length === 0 || layoutWidth <= 0)
        return
      const rect = target.getBoundingClientRect()
      if (rect.width <= 0)
        return
      const x = ((event.clientX - rect.left) / rect.width) * layoutWidth
      if (x < layoutX0 - 10 || x > layoutX1 + 10) {
        hoverIndex.value = null
        return
      }
      let nearest = 0
      let best = Number.POSITIVE_INFINITY
      for (let i = 0; i < layoutXs.length; i++) {
        const distance = Math.abs(layoutXs[i]! - x)
        if (distance < best) {
          best = distance
          nearest = i
        }
      }
      hoverIndex.value = nearest
    }

    function handlePointerLeave() {
      hoverIndex.value = null
    }

    return () => {
      const w = width.value
      const boxH = height.value
      const data = props.data ?? []
      const nodes = flattenVNodes(slots.default?.() ?? [])

      const areaNodes = nodes.filter(n => vnodeName(n) === 'VisArea')
      const lineNodes = nodes.filter(n => vnodeName(n) === 'VisLine')
      const axisNodes = nodes.filter(n => vnodeName(n) === 'VisAxis')
      const crosshairNode = nodes.find(n => vnodeName(n) === 'VisCrosshair')
      const xAxisNode = axisNodes.find(n => getProp(n.props, 'type') === 'x')
      const yAxisNode = axisNodes.find(n => getProp(n.props, 'type') === 'y')
      const xAxisProps = xAxisNode?.props ?? null
      const yAxisProps = yAxisNode?.props ?? null
      const hasYAxis = !!yAxisProps

      // 绘图区：不用父级传入的负 margin（官网传 left: -40 给 Unovis 做偏移），自己留出轴标签空间
      const x0 = hasYAxis ? 46 : 16
      const x1 = Math.max(x0 + 10, w - 14)
      const y0 = 12
      const y1 = Math.max(y0 + 10, boxH - 28)

      interface SeriesModel {
        kind: 'area' | 'line'
        props: Record<string, any>
        yFns: Accessor[]
        values: number[][]
      }

      const seriesModels: SeriesModel[] = []
      for (const node of [...areaNodes, ...lineNodes]) {
        const nodeProps = (node.props ?? {}) as Record<string, any>
        const yProp = getProp(nodeProps, 'y')
        const yFns = (Array.isArray(yProp) ? yProp : [yProp]).filter((fn): fn is Accessor => typeof fn === 'function')
        if (yFns.length === 0)
          continue
        const values = yFns.map(fn => data.map((d, i) => Number(fn(d, i)) || 0))
        seriesModels.push({
          kind: vnodeName(node) === 'VisArea' ? 'area' : 'line',
          props: nodeProps,
          yFns,
          values,
        })
      }

      // X 轴：Date 按时间戳等比例；数值按数值等比例；其余按下标均匀分布
      const firstXFn = getProp(seriesModels[0]?.props, 'x') as Accessor | undefined
      const xRaw = data.map((d, i) => (firstXFn ? firstXFn(d, i) : i))
      const xNumeric = xRaw.map((v) => {
        if (v instanceof Date)
          return v.getTime()
        return typeof v === 'number' ? v : Number.NaN
      })
      const useNumericX = xNumeric.length > 1 && xNumeric.every(v => Number.isFinite(v))
      const numericMin = useNumericX ? Math.min(...xNumeric) : 0
      const numericMax = useNumericX ? Math.max(...xNumeric) : 0

      const toX = (index: number) => {
        if (data.length <= 1)
          return (x0 + x1) / 2
        if (useNumericX && numericMax > numericMin)
          return x0 + ((xNumeric[index]! - numericMin) / (numericMax - numericMin)) * (x1 - x0)
        return x0 + (index / (data.length - 1)) * (x1 - x0)
      }

      // Y 轴范围
      const allValues = seriesModels.flatMap(model => model.values.flat())
      let domainMin = 0
      let domainMax = 1
      if (Array.isArray(props.yDomain) && props.yDomain.length >= 2) {
        domainMin = Number(props.yDomain[0]) || 0
        domainMax = Number(props.yDomain[1]) || 1
      }
      else if (allValues.length > 0) {
        const rawMin = Math.min(0, ...allValues)
        const rawMax = Math.max(1, ...allValues)
        const pad = (rawMax - rawMin) * 0.08 || 1
        domainMin = Math.max(0, rawMin - (rawMin < 0 ? pad : 0))
        domainMax = rawMax + pad
      }
      if (domainMax <= domainMin)
        domainMax = domainMin + 1

      const toY = (value: number) => y1 - ((value - domainMin) / (domainMax - domainMin)) * (y1 - y0)

      layoutXs = data.map((_, i) => toX(i))
      layoutWidth = w
      layoutX0 = x0
      layoutX1 = x1

      const children: VNode[] = []

      if (props.svgDefs)
        children.push(h('defs', { innerHTML: props.svgDefs }))
      children.push(h('clipPath', { id: clipId }, [
        h('rect', { x: x0, y: y0, width: Math.max(0, x1 - x0), height: Math.max(0, y1 - y0) }),
      ]))

      // Y 轴刻度 + 横向网格线
      if (hasYAxis) {
        const tickCount = 5
        const yTicks = Array.from({ length: tickCount }, (_, i) => domainMin + ((domainMax - domainMin) * i) / (tickCount - 1))
        for (const tick of yTicks) {
          const yy = toY(tick)
          if (getProp(yAxisProps, 'gridLine', 'grid-line') !== false) {
            children.push(h('line', {
              x1: x0,
              x2: x1,
              y1: yy,
              y2: yy,
              stroke: 'var(--border)',
              'stroke-width': 1,
              'stroke-dasharray': '3 4',
            }))
          }
          children.push(h('text', {
            x: x0 - 8,
            y: yy,
            'text-anchor': 'end',
            'dominant-baseline': 'middle',
            class: 'tick_text',
            'font-size': 10.5,
            fill: 'var(--muted-foreground)',
          }, formatYTick(tick)))
        }
      }

      // 面积层
      for (const model of seriesModels) {
        if (model.kind !== 'area')
          continue
        const opacity = Number(getProp(model.props, 'opacity') ?? 0.25)
        model.values.forEach((values, seriesIndex) => {
          const points: XYPoint[] = values.map((value, i) => ({
            x: toX(i),
            y: clamp(toY(value), y0, y1),
          }))
          if (points.length === 0)
            return
          const lineD = smoothPath(points)
          const last = points[points.length - 1]!
          const first = points[0]!
          const areaD = `${lineD} L${last.x.toFixed(2)} ${y1.toFixed(2)} L${first.x.toFixed(2)} ${y1.toFixed(2)} Z`
          const color = resolveColor(getProp(model.props, 'color'), data[0], seriesIndex)
          children.push(h('path', {
            d: areaD,
            fill: color,
            'fill-opacity': opacity,
            'clip-path': `url(#${clipId})`,
            'data-series': 'area',
          }))
        })
      }

      // 折线层
      for (const model of seriesModels) {
        if (model.kind !== 'line')
          continue
        const lineWidth = Number(getProp(model.props, 'lineWidth', 'line-width') ?? 2)
        model.values.forEach((values, seriesIndex) => {
          const points: XYPoint[] = values.map((value, i) => ({
            x: toX(i),
            y: clamp(toY(value), y0, y1),
          }))
          if (points.length === 0)
            return
          const color = resolveColor(getProp(model.props, 'color'), data[0], seriesIndex)
          children.push(h('path', {
            d: smoothPath(points),
            fill: 'none',
            stroke: color,
            'stroke-width': lineWidth,
            'stroke-linecap': 'round',
            'stroke-linejoin': 'round',
            'clip-path': `url(#${clipId})`,
            'data-series': 'line',
          }))
        })
      }

      // X 轴刻度
      if (xAxisNode && data.length > 0) {
        const tickCount = Math.max(1, Number(getProp(xAxisProps, 'numTicks', 'num-ticks') ?? 5))
        const tickIndexes: number[] = []
        if (data.length === 1) {
          tickIndexes.push(0)
        }
        else {
          const count = Math.min(tickCount, data.length)
          for (let k = 0; k < count; k++) {
            const idx = Math.round((k * (data.length - 1)) / Math.max(1, count - 1))
            if (!tickIndexes.includes(idx))
              tickIndexes.push(idx)
          }
        }
        const tickFormat = getProp(xAxisProps, 'tickFormat', 'tick-format') as ((value: any, index: number) => string) | undefined
        for (const index of tickIndexes) {
          const raw = xRaw[index]
          let label: string
          if (tickFormat) {
            label = String(tickFormat(raw, index) ?? '')
          }
          else if (raw instanceof Date) {
            label = raw.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
          }
          else {
            label = raw == null ? '' : String(raw)
          }
          if (!label)
            continue
          const xx = clamp(toX(index), x0 + 4, x1 - 4)
          children.push(h('text', {
            x: xx,
            y: y1 + 18,
            'text-anchor': 'middle',
            class: 'tick_text',
            'font-size': 10.5,
            fill: 'var(--muted-foreground)',
          }, label))
        }
      }

      // 悬停十字线 + 圆点 + 提示框
      const hover = hoverIndex.value
      let tooltipHtml = ''
      let tooltipLeft = 0
      if (hover !== null && hover >= 0 && hover < data.length) {
        const hx = toX(hover)
        children.push(h('line', {
          x1: hx,
          x2: hx,
          y1: y0,
          y2: y1,
          stroke: 'var(--border)',
          'stroke-width': 1,
          'stroke-dasharray': '3 3',
        }))
        for (const model of seriesModels) {
          if (model.kind !== 'line')
            continue
          model.values.forEach((values, seriesIndex) => {
            const value = values[hover]
            if (value === undefined)
              return
            const color = resolveColor(getProp(model.props, 'color'), data[hover], seriesIndex, 'var(--primary)')
            children.push(h('circle', {
              cx: hx,
              cy: clamp(toY(value), y0, y1),
              r: 3.5,
              fill: 'var(--background)',
              stroke: color,
              'stroke-width': 2,
            }))
          })
        }

        const template = crosshairNode ? getProp(crosshairNode.props, 'template') : undefined
        if (typeof template === 'function') {
          const item = data[hover]
          try {
            tooltipHtml = String(template(item, item?.date) ?? '')
          }
          catch {
            tooltipHtml = ''
          }
        }
        else if (typeof template === 'string') {
          tooltipHtml = template
        }
        tooltipLeft = clamp(hx + 12, 8, Math.max(8, w - 188))
      }

      const svg = h('svg', {
        viewBox: `0 0 ${w} ${boxH}`,
        width: '100%',
        height: '100%',
        class: 'block size-full overflow-hidden',
        role: 'img',
        'aria-label': 'Interactive area chart',
        onPointermove: handlePointerMove,
        onPointerleave: handlePointerLeave,
      }, children)

      return h('div', {
        ref: el,
        class: 'relative h-full w-full min-h-0 select-none',
        'data-vis-xy-container': '',
      }, [
        svg,
        tooltipHtml
          ? h('div', {
              class: 'pointer-events-none absolute top-2 z-10',
              style: { left: `${tooltipLeft}px` },
              'data-vis-tooltip': '',
              innerHTML: tooltipHtml,
            })
          : null,
      ])
    }
  },
})
