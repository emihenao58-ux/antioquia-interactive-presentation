'use client'

import { useEffect, useMemo } from 'react'
import { geoMercator, geoPath } from 'd3-geo'
import {
  motion,
  useMotionValue,
  useTransform,
  animate,
  useMotionTemplate,
} from 'framer-motion'
import colombia from '@/lib/geo/colombia-departments.json'

const W = 820
const H = 1000
const ANTIOQUIA = 'ANTIOQUIA'

type Feature = {
  type: 'Feature'
  properties: { name: string }
  geometry: { type: string; coordinates: unknown }
}

interface ColombiaMapProps {
  /** Trigger the cinematic zoom toward Antioquia */
  zoom?: boolean
  /** delay before the zoom starts (seconds) */
  zoomDelay?: number
}

export function ColombiaMap({ zoom = true, zoomDelay = 2.4 }: ColombiaMapProps) {
  const { paths, antioquiaPath, target, antioquiaCentroid } = useMemo(() => {
    const fc = colombia as unknown as {
      type: 'FeatureCollection'
      features: Feature[]
    }
    const projection = geoMercator().fitExtent(
      [
        [40, 40],
        [W - 40, H - 40],
      ],
      fc as never,
    )
    const path = geoPath(projection)

    const paths = fc.features.map((f) => ({
      name: f.properties.name,
      d: path(f as never) ?? '',
      isAntioquia: f.properties.name === ANTIOQUIA,
    }))

    const antFeature = fc.features.find(
      (f) => f.properties.name === ANTIOQUIA,
    ) as Feature
    const antioquiaPath = path(antFeature as never) ?? ''
    const [[x0, y0], [x1, y1]] = path.bounds(antFeature as never)
    const [cx, cy] = path.centroid(antFeature as never)

    // Scale so Antioquia comfortably fills the frame
    const pad = 1.9
    const scale = Math.min(W / (x1 - x0), H / (y1 - y0)) / pad
    return {
      paths,
      antioquiaPath,
      antioquiaCentroid: [cx, cy] as [number, number],
      target: { cx, cy, scale },
    }
  }, [])

  // Animate a single progress value 0 -> 1
  const t = useMotionValue(0)

  useEffect(() => {
    if (!zoom) return
    const controls = animate(t, 1, {
      duration: 2.6,
      delay: zoomDelay,
      ease: [0.22, 1, 0.36, 1],
    })
    return () => controls.stop()
  }, [zoom, zoomDelay, t])

  // Interpolate viewBox from full Colombia to a tight frame on Antioquia
  const vbX = useTransform(t, [0, 1], [0, target.cx - W / target.scale / 2])
  const vbY = useTransform(t, [0, 1], [0, target.cy - H / target.scale / 2])
  const vbW = useTransform(t, [0, 1], [W, W / target.scale])
  const vbH = useTransform(t, [0, 1], [H, H / target.scale])
  const viewBox = useMotionTemplate`${vbX} ${vbY} ${vbW} ${vbH}`

  // Non-Antioquia departments fade back as we zoom in
  const othersOpacity = useTransform(t, [0, 0.6, 1], [0.5, 0.28, 0.14])
  const antGlow = useTransform(t, [0, 1], [0.9, 1])

  return (
    <div className="absolute inset-0 flex items-center justify-center">
      <motion.svg
        viewBox={viewBox}
        className="h-full w-full"
        preserveAspectRatio="xMidYMid meet"
        aria-label="Mapa de Colombia con el departamento de Antioquia resaltado"
      >
        <defs>
          <filter id="ant-glow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="6" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Other departments */}
        {paths
          .filter((p) => !p.isAntioquia)
          .map((p) => (
            <motion.path
              key={p.name}
              d={p.d}
              fill="oklch(0.3 0.02 155)"
              stroke="oklch(0.55 0.02 155)"
              strokeWidth={0.6}
              style={{ opacity: othersOpacity }}
              vectorEffect="non-scaling-stroke"
            />
          ))}

        {/* Antioquia highlighted */}
        <motion.path
          d={antioquiaPath}
          fill="oklch(0.6 0.13 156)"
          stroke="oklch(0.85 0.13 90)"
          strokeWidth={1.4}
          vectorEffect="non-scaling-stroke"
          filter="url(#ant-glow)"
          style={{ opacity: antGlow }}
        />

        {/* Capital marker (Medellín) appears once zoomed */}
        <motion.circle
          cx={antioquiaCentroid[0] - 6}
          cy={antioquiaCentroid[1] + 20}
          r={3.2}
          fill="oklch(0.85 0.13 90)"
          vectorEffect="non-scaling-stroke"
          style={{ opacity: useTransform(t, [0.6, 1], [0, 1]) }}
        />
      </motion.svg>
    </div>
  )
}
