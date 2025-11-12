import { useEffect, useRef } from "react"
import { BackButton } from "@/components/ui/back-button"

interface Point {
  x: number
  y: number
}

interface Branch {
  parent: Branch | null
  branches: Branch[]
  p0: Point
  p1: Point
  level: number
  life: number
  angle: number
  vx: number
  vy: number
  grow(): void
}

export default function FancyPage() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const animationRef = useRef<number>(0)

  useEffect(() => {
    // Load Google Font
    const link = document.createElement("link")
    link.href = "https://fonts.googleapis.com/css?family=Poiret+One"
    link.rel = "stylesheet"
    document.head.appendChild(link)

    return () => {
      document.head.removeChild(link)
    }
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    // Ensure ctx is always defined in this scope
    const context = ctx

    // Canvas setup
    const resizeCanvas = () => {
      canvas.width = canvas.offsetWidth
      canvas.height = canvas.offsetHeight
    }
    resizeCanvas()
    window.addEventListener("resize", resizeCanvas)

    // Prevent default behaviors
    canvas.onselectstart = () => false
    canvas.ondragstart = () => false

    // Variables
    const maxLevels = 7
    let nBranches = 0
    const maxBranches = 200
    let autorun = true
    let frame = 0

    // Pointer state
    const pointer = {
      x: canvas.width * 0.5,
      y: canvas.height * 0.5,
      px: 0,
      py: 0,
      moveDistance: 0,
    }

    // Branch class
    class BranchClass implements Branch {
      parent: Branch | null
      branches: Branch[]
      p0: Point
      p1: Point
      level: number
      life: number
      angle: number
      vx: number
      vy: number

      constructor(parent: Branch | null, level: number, x: number, y: number) {
        this.parent = parent
        this.branches = []
        this.p0 = parent ? { ...parent.p1 } : { x, y }
        this.p1 = { x, y }
        this.level = level
        this.life = 20
        this.angle = 0
        this.vx = 0
        this.vy = 0
      }

      grow() {
        // Recursively grow children branches
        for (let i = 0; i < this.branches.length; i++) {
          this.branches[i].grow()
        }

        // Grow branch
        if (this.life > 1) {
          this.p1.x += this.vx
          this.p1.y += this.vy

          context.beginPath()
          context.lineCap = "round"

          if (this.level) {
            // Draw branch
            context.lineWidth = this.level * 6 - 5
            context.strokeStyle = "#000"

            if (this.parent) {
              context.moveTo(this.parent.p0.x, this.parent.p0.y)
              context.quadraticCurveTo(this.p0.x, this.p0.y, this.p1.x, this.p1.y)
            }

            context.stroke()
          } else {
            // Draw leaf
            context.lineWidth = 10
            context.strokeStyle = "#f40"
            context.moveTo(this.p0.x, this.p0.y)
            context.lineTo(this.p1.x, this.p1.y)
            context.stroke()
          }
        }

        // Create sub branches
        if (this.life === 1 && this.level > 0 && this.level < maxLevels) {
          this.branches.push(newBranch(this))
          this.branches.push(newBranch(this))
        }

        // Decrement branch life
        this.life--
      }
    }

    // New branch factory
    const newBranch = (parent: Branch): Branch => {
      const branch = new BranchClass(parent, parent.level - 1, parent.p1.x, parent.p1.y)

      branch.angle =
        autorun && parent.level === maxLevels
          ? Math.random() * 2 * Math.PI
          : Math.atan2(parent.p1.y - parent.p0.y, parent.p1.x - parent.p0.x) +
            (Math.random() * 1.4 - 0.7)

      branch.vx = Math.cos(branch.angle) * 12
      branch.vy = Math.sin(branch.angle) * 12

      branch.life =
        branch.level === 1 ? 5 : Math.round(Math.random() * (branch.level * 2)) + 2

      return branch
    }

    // Initialize root branch
    let root: Branch = new BranchClass(null, maxLevels, pointer.x, pointer.y)
    let current: Branch = root

    // Pointer move handler
    const handlePointerMove = (e: MouseEvent | TouchEvent) => {
      e.preventDefault()
      const pointerEvent = "touches" in e ? e.touches[0] : e

      pointer.x = pointerEvent.clientX
      pointer.y = pointerEvent.clientY

      const dx = pointer.x - pointer.px
      const dy = pointer.y - pointer.py

      pointer.moveDistance += Math.sqrt(dx * dx + dy * dy)

      // Speed limit
      if (pointer.moveDistance > 40) {
        pointer.x = pointer.px + dx * 0.1
        pointer.y = pointer.py + dy * 0.1
      }

      // Cancel autorun
      if (autorun) {
        pointer.x = pointerEvent.clientX
        pointer.y = pointerEvent.clientY
        root = new BranchClass(null, maxLevels, pointer.x, pointer.y)
        current = root
        autorun = false
        const textElement = document.getElementById("fancy-text")
        if (textElement) textElement.innerHTML = ""
      }

      pointer.px = pointer.x
      pointer.py = pointer.y
    }

    // Animation loop
    const run = () => {
      animationRef.current = requestAnimationFrame(run)

      // Clear screen with fade effect
      if (++frame % 2) {
        context.globalCompositeOperation = "lighter"
        context.fillStyle = "rgba(255,255,255,0.01)"
        context.fillRect(0, 0, canvas.width, canvas.height)
        context.globalCompositeOperation = "source-over"
      }

      // Follow the pointer
      current.p1.x = pointer.x
      current.p1.y = pointer.y

      // Grow tree
      root.grow()

      // Create trunk branches
      if ((autorun && Math.random() > 0.8) || pointer.moveDistance > 20) {
        pointer.moveDistance = 0
        const branch = new BranchClass(current, current.level, current.p1.x, current.p1.y)
        current.branches.push(branch)

        if (Math.random() > 0.8) current.branches.push(newBranch(current))

        current = branch
        nBranches++
      }

      // Cut the tree
      if (nBranches > maxBranches) {
        root = root.branches[0]
        nBranches--
      }
    }

    // Event listeners
    window.addEventListener("mousemove", handlePointerMove)
    canvas.addEventListener("touchmove", handlePointerMove)

    // Start animation
    run()

    // Cleanup
    return () => {
      window.removeEventListener("resize", resizeCanvas)
      window.removeEventListener("mousemove", handlePointerMove)
      canvas.removeEventListener("touchmove", handlePointerMove)
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
    }
  }, [])

  return (
    <div className="relative h-screen w-screen overflow-hidden bg-white">
      <BackButton to="/hover" />

      <canvas ref={canvasRef} className="absolute h-full w-full bg-white" />

      <div className="pointer-events-none absolute bottom-10 left-0 w-full">
        <div
          id="fancy-text"
          className="absolute -top-8 left-0 w-full text-center text-3xl text-gray-500"
          style={{ fontFamily: "'Poiret One', cursive" }}
        >
          this pen is mouse/touch interactive
        </div>
      </div>
    </div>
  )
}
