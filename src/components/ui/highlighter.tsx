import { useEffect, useRef, useCallback } from "react"
import type React from "react"
import { useInView } from "motion/react"
import { annotate } from "rough-notation"
import { type RoughAnnotation } from "rough-notation/lib/model"

type AnnotationAction =
  | "highlight"
  | "underline"
  | "box"
  | "circle"
  | "strike-through"
  | "crossed-off"
  | "bracket"

interface HighlighterProps {
  children: React.ReactNode
  action?: AnnotationAction
  color?: string
  strokeWidth?: number
  animationDuration?: number
  iterations?: number
  padding?: number
  multiline?: boolean
  isView?: boolean
  playOnHover?: boolean // 新增：悬停时重复播放动画
}

export function Highlighter({
  children,
  action = "highlight",
  color = "#ffd1dc",
  strokeWidth = 1.5,
  animationDuration = 600,
  iterations = 2,
  padding = 2,
  multiline = true,
  isView = false,
  playOnHover = false,
}: HighlighterProps) {
  const elementRef = useRef<HTMLSpanElement>(null)
  const annotationRef = useRef<RoughAnnotation | null>(null)
  const resizeObserverRef = useRef<ResizeObserver | null>(null)

  const isInView = useInView(elementRef, {
    once: true,
    margin: "-10%",
  })

  // If isView is false, always show. If isView is true, wait for inView
  const shouldShow = !isView || isInView

  // 创建注释的函数
  const createAnnotation = useCallback(() => {
    const element = elementRef.current
    if (!element) return

    const annotationConfig = {
      type: action,
      color,
      strokeWidth,
      animationDuration,
      iterations,
      padding,
      multiline,
    }

    const annotation = annotate(element, annotationConfig)
    annotationRef.current = annotation
    annotation.show()
  }, [action, color, strokeWidth, animationDuration, iterations, padding, multiline])

  // 清除注释的函数
  const clearAnnotation = useCallback(() => {
    const element = elementRef.current
    if (!element) return

    // 清除当前注释
    if (annotationRef.current) {
      try {
        annotationRef.current.hide()
        annotationRef.current.remove()
      } catch (e) {
        // 忽略错误
      }
      annotationRef.current = null
    }

    // 手动清理所有 SVG 元素
    const svgElements = element.querySelectorAll('svg')
    svgElements.forEach((svg) => svg.remove())
  }, [])

  useEffect(() => {
    if (!shouldShow) return

    const element = elementRef.current
    if (!element) return

    // 创建注释
    createAnnotation()

    // 设置 ResizeObserver
    const resizeObserver = new ResizeObserver(() => {
      if (annotationRef.current) {
        annotationRef.current.hide()
        annotationRef.current.show()
      }
    })

    resizeObserver.observe(element)
    resizeObserver.observe(document.body)
    resizeObserverRef.current = resizeObserver

    return () => {
      clearAnnotation()
      if (resizeObserverRef.current) {
        resizeObserverRef.current.disconnect()
        resizeObserverRef.current = null
      }
    }
  }, [shouldShow, createAnnotation, clearAnnotation])

  const handleMouseEnter = useCallback(() => {
    if (!playOnHover) return

    // 先清除
    clearAnnotation()

    // 延迟后重新创建
    setTimeout(() => {
      createAnnotation()
    }, 100)
  }, [playOnHover, clearAnnotation, createAnnotation])

  return (
    <span
      ref={elementRef}
      className="relative inline bg-transparent"
      onMouseEnter={handleMouseEnter}
    >
      {children}
    </span>
  )
}
