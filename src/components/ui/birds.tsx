import { cn } from "@/lib/utils"
import birdSprite from "@/assets/bird-cells-new.svg"

/**
 * 飞鸟动画背景。
 * 移植自 animations-master/flyingbirds：用 SVG 精灵图通过 background-position 步进切换扇翅，
 * 容器沿 transform 路径移动。适配 Bento 卡片：撑满父容器，overflow 由卡片裁剪。
 */
export function Birds({ className }: { className?: string }) {
  return (
    <div className={cn("absolute inset-0 overflow-hidden", className)}>
      <style>{`
        .birds-bird {
          background-image: url(${birdSprite});
          background-size: auto 100%;
          width: 88px;
          height: 125px;
          will-change: background-position;
          animation-name: birds-fly-cycle;
          animation-timing-function: steps(10);
          animation-iteration-count: infinite;
        }
        /* 暗模式下鸟由黑剪影反色为白，避免在深色背景上不可见 */
        .dark .birds-bird {
          filter: invert(1);
        }
        .birds-bird--one   { animation-duration: 1s;    animation-delay: -0.5s; }
        .birds-bird--two   { animation-duration: 0.9s;  animation-delay: -0.75s; }
        .birds-bird--three { animation-duration: 1.25s; animation-delay: -0.25s; }
        .birds-bird--four  { animation-duration: 1.1s;  animation-delay: -0.5s; }

        .birds-container {
          position: absolute;
          top: 20%;
          left: -10%;
          transform: scale(0) translateX(-10vw);
          will-change: transform;
          animation-name: birds-fly-right-one;
          animation-timing-function: linear;
          animation-iteration-count: infinite;
        }
        .birds-container--one   { animation-duration: 15s;   animation-delay: 0s; }
        .birds-container--two   { animation-duration: 16s;   animation-delay: 1s; }
        .birds-container--three { animation-duration: 14.6s; animation-delay: 9.5s; }
        .birds-container--four  { animation-duration: 16s;   animation-delay: 10.25s; }

        @keyframes birds-fly-cycle {
          100% { background-position: -900px 0; }
        }
        @keyframes birds-fly-right-one {
          0%   { transform: scale(0.3) translateX(-10vw); }
          10%  { transform: translateY(2vh) translateX(10vw) scale(0.4); }
          20%  { transform: translateY(0vh) translateX(30vw) scale(0.5); }
          30%  { transform: translateY(4vh) translateX(50vw) scale(0.6); }
          40%  { transform: translateY(2vh) translateX(70vw) scale(0.6); }
          50%  { transform: translateY(0vh) translateX(90vw) scale(0.6); }
          60%  { transform: translateY(0vh) translateX(110vw) scale(0.6); }
          100% { transform: translateY(0vh) translateX(110vw) scale(0.6); }
        }
      `}</style>

      <div className="birds-container birds-container--one">
        <div className="birds-bird birds-bird--one" />
      </div>
      <div className="birds-container birds-container--two">
        <div className="birds-bird birds-bird--two" />
      </div>
      <div className="birds-container birds-container--three">
        <div className="birds-bird birds-bird--three" />
      </div>
      <div className="birds-container birds-container--four">
        <div className="birds-bird birds-bird--four" />
      </div>
    </div>
  )
}
