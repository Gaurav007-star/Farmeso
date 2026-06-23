import { useEffect, useRef } from 'react'
import { animate } from 'motion'
import { useInView } from 'framer-motion'

interface CountUpProps {
  from?: number
  to: number
  suffix?: string
  decimals?: number
  formatter?: (value: number) => string
}

const CountUp = ({ from = 0, to, suffix = '', decimals = 0, formatter }: CountUpProps) => {
  const ref = useRef<HTMLSpanElement>(null)
  const containerRef = useRef<HTMLSpanElement>(null)
  const isInView = useInView(containerRef, { once: true })

  useEffect(() => {
    if (!isInView) return

    const element = ref.current
    if (!element) return

    const controls = animate(from, to, {
      duration: 2,
      ease: 'easeOut',
      onUpdate: (value) => {
        if (formatter) {
          element.textContent = formatter(value) + suffix
        } else {
          element.textContent = value.toLocaleString('en-US', {
            minimumFractionDigits: decimals,
            maximumFractionDigits: decimals,
          }) + suffix
        }
      },
    })

    return () => controls.stop()
  }, [isInView, from, to, suffix, decimals, formatter])

  return (
    <span ref={containerRef}>
      <span ref={ref}>
        {formatter ? formatter(from) : from.toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}{suffix}
      </span>
    </span>
  )
}

export default CountUp
