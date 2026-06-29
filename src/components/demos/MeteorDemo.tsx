import { AnimatedThemeToggler } from "@/components/ui/animated-theme-toggler"
import { Meteors } from "@/components/ui/meteors"

export function MeteorDemo() {
  return (
    <div className="relative flex min-h-[300px] h-[50vh] w-full flex-col items-center justify-center overflow-hidden rounded-lg">
      <div className="absolute left-2 top-1 z-10">
        <AnimatedThemeToggler />
      </div>
      <Meteors number={30} />
      <span className="pointer-events-none bg-gradient-to-b from-black to-gray-300/80 bg-clip-text text-center text-6xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl leading-tight font-semibold whitespace-normal text-transparent dark:from-white dark:to-slate-900/10">
        Young
      </span>
    </div>
  )
}
