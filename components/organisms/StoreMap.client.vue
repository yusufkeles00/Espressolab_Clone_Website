<script setup lang="ts">
import L from 'leaflet'

export interface MapPoint {
  id: string
  name: string
  lat: number
  lng: number
}

/** OpenStreetMap haritası. Yakın noktalar uzak görünümde tek dairede toplanır. */
const props = defineProps<{ points: MapPoint[]; label: string }>()
const emit = defineEmits<{ select: [id: string] }>()

const CLUSTER_DISTANCE = 56
const host = useTemplateRef<HTMLDivElement>('host')
let map: L.Map | undefined
const markers = L.layerGroup()

interface Cluster {
  center: L.Point
  points: MapPoint[]
}

const clusterPoints = (target: L.Map): Cluster[] => {
  const clusters: Cluster[] = []
  for (const point of props.points) {
    const position = target.project([point.lat, point.lng])
    const near = clusters.find((cluster) => cluster.center.distanceTo(position) < CLUSTER_DISTANCE)
    if (near) near.points.push(point)
    else clusters.push({ center: position, points: [point] })
  }
  return clusters
}

const draw = (): void => {
  if (!map) return
  markers.clearLayers()
  for (const { points } of clusterPoints(map)) {
    const [first] = points
    if (!first) continue
    const isSingle = points.length === 1
    const title = isSingle ? first.name : `${points.length} mağaza`
    const marker = L.marker([first.lat, first.lng], {
      title,
      alt: title,
      icon: L.divIcon({ className: isSingle ? 'map-pin' : 'map-pin map-pin--cluster', html: isSingle ? '' : String(points.length), iconSize: isSingle ? [22, 22] : [38, 38] }),
    })
    marker.on('click', () => {
      if (isSingle) emit('select', first.id)
      else map?.fitBounds(L.latLngBounds(points.map((p) => [p.lat, p.lng])), { padding: [60, 60], maxZoom: 14 })
    })
    markers.addLayer(marker)
  }
}

const fit = (): void => {
  if (!map || !props.points.length) return
  map.fitBounds(L.latLngBounds(props.points.map((p) => [p.lat, p.lng])), { padding: [48, 48], maxZoom: 14, animate: false })
  draw()
}

// ".client" bileşenlerde içerik mounted anından sonra çizilir; bu yüzden öğenin kendisi beklenir.
watch(host, (element) => {
  if (!element || map) return
  map = L.map(element, { scrollWheelZoom: false, center: [39, 35], zoom: 6 })
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 18, attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>' }).addTo(map)
  markers.addTo(map)
  map.on('zoomend', draw)
  fit()
}, { flush: 'post' })
watch(() => props.points, fit)
onBeforeUnmount(() => map?.remove())
</script>

<template>
  <div ref="host" class="map" role="region" :aria-label="label" />
</template>

<style scoped>
.map { z-index: 0; width: 100%; height: 100%; min-height: 320px; border-radius: 14px; background: #dfe7ea; }
.map :deep(.map-pin) { display: grid; place-items: center; border: 3px solid #fff; border-radius: 50%; background: var(--red); box-shadow: 0 2px 8px rgb(0 0 0 / 30%); color: #fff; font: 700 14px var(--font-body); }
.map :deep(.map-pin--cluster) { border: 0; box-shadow: 0 0 0 5px rgb(174 1 1 / 25%); }
</style>
