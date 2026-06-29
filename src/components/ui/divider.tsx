import { useRef } from "react"
import { cn } from "@/lib/utils"

/**
 * 渐变细线 + 圆点 分隔符（带动画与交互，性能优先）。
 * - 进入动画：左右两条线从中间圆点向两端生长展开（纯 CSS）。
 * - 交互：鼠标横向移动时，圆点用 requestAnimationFrame 直接操作 DOM 跟随，
 *   放大/发光也直接改 style，全程零 React 重渲染，保证流畅。
 * - 鼠标离开平滑回中心。
 */
export function Divider({ className }: { className?: string }) {
  const trackRef = useRef<HTMLDivElement>(null)
  const dotRef = useRef<HTMLSpanElement>(null)
  const rafRef = useRef<number>(0)
  const targetXRef = useRef<number>(0.5) // 目标位置 0~1
  const activeRef = useRef<boolean>(false)

  // 用 rAF 循环把 dot 位置缓动到目标位置（丝滑跟随，节流 setState）
  const tick = () => {
    const dot = dotRef.current
    if (dot) {
      const pos = targetXRef.current
      // 离中心的距离：0（中心）~ 0.5（端点），用于驱动放大与发光
      const dist = Math.abs(pos - 0.5) // 0 ~ 0.5
      const t = dist / 0.5 // 0（中心）~ 1（端点）
      // 直接改 left，靠 transition/缓动让它顺滑
      dot.style.left = `${pos * 100}%`
      // 激活态：从中点最小（scale 1，无发光）到端点最大（scale 2.4，强发光）
      if (activeRef.current) {
        const scale = 1 + t * 1.4 // 1 ~ 2.4
        const glow = Math.round(t * 14) // 0 ~ 14
        const spread = +(t * 3).toFixed(1) // 0 ~ 3
        const opacity = (0.85 + t * 0.15).toFixed(2) // 0.85 ~ 1
        dot.style.transform = `translate(-50%, -50%) scale(${scale})`
        dot.style.boxShadow =
          t > 0 ? `0 0 ${glow}px ${spread}px currentColor` : "0 0 0 0 transparent"
        dot.style.opacity = opacity
      } else {
        dot.style.transform = "translate(-50%, -50%) scale(1)"
        dot.style.boxShadow = "0 0 0 0 transparent"
        dot.style.opacity = "0.85"
      }
    }
    rafRef.current = requestAnimationFrame(tick)
  }

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = trackRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const x = e.clientX - rect.left
    targetXRef.current = Math.min(1, Math.max(0, x / rect.width))
  }

  const handleEnter = () => {
    activeRef.current = true
    if (!rafRef.current) rafRef.current = requestAnimationFrame(tick)
  }

  const handleLeave = () => {
    activeRef.current = false
    targetXRef.current = 0.5 // 回中心
    // 离开后给一段时间回到中心，再停止 rAF 循环
    window.setTimeout(() => {
      if (!activeRef.current) {
        cancelAnimationFrame(rafRef.current)
        rafRef.current = 0
      }
    }, 350)
  }

  return (
    <div className={cn("w-full", className)} aria-hidden="true">
      <div
        ref={trackRef}
        className="group relative flex w-full items-center justify-center py-4 text-neutral-400 dark:text-neutral-500"
        onMouseMove={handleMove}
        onMouseEnter={handleEnter}
        onMouseLeave={handleLeave}
      >
        {/* 左侧渐变细线：从中间向左生长 */}
        <span
          className="h-px w-1/3 max-w-[240px] origin-right bg-current"
          style={{
            background:
              "linear-gradient(to right, transparent, currentColor)",
            animation: "divider-grow 0.9s cubic-bezier(0.22,1,0.36,1) 0.1s",
          }}
        />
        {/* 中间圆点：跟随鼠标，DOM 直接操作 */}
        <span
          ref={dotRef}
          className="pointer-events-none absolute top-1/2 z-10 h-1.5 w-1.5 rounded-full bg-current"
          style={{
            left: "50%",
            transform: "translate(-50%, -50%) scale(1)",
            // left 保留平滑拖尾；transform/box-shadow/opacity 由 rAF 实时随位置驱动，
            // 不加 transition 以保证大小变化紧跟位置（否则快速移动时放大滞后）
            transition:
              "left 0.18s ease-out, box-shadow 0.15s ease-out, opacity 0.15s ease-out",
            boxShadow: "0 0 0 0 transparent",
            opacity: 0.85,
          }}
        />
        {/* 右侧渐变细线：从中间向右生长 */}
        <span
          className="h-px w-1/3 max-w-[240px] origin-left bg-current"
          style={{
            background:
              "linear-gradient(to left, transparent, currentColor)",
            animation: "divider-grow 0.9s cubic-bezier(0.22,1,0.36,1) 0.1s",
          }}
        />

        <style>{`
          @keyframes divider-grow {
            from { transform: scaleX(0); }
            to   { transform: scaleX(1); }
          }
        `}</style>
      </div>
    </div>
  )
}
