import type React from "react"
import {
  BellIcon,
  GlobeIcon,
  InputIcon,
} from "@radix-ui/react-icons"
import { cn } from "@/lib/utils"
import youngIcon from "@/assets/img/youngIcon.svg"

// 图标组件通用 props 类型
export type IconProps = React.HTMLAttributes<SVGElement>

// 卡片图标包装（为 radix 图标上色）
export const ColorfulInputIcon = ({ className, ...props }: React.ComponentProps<typeof InputIcon>) => (
  <InputIcon className={cn("text-violet-500", className)} {...props} />
)
export const ColorfulGlobeIcon = ({ className, ...props }: React.ComponentProps<typeof GlobeIcon>) => (
  <GlobeIcon className={cn("text-green-500", className)} {...props} />
)
export const ColorfulBellIcon = ({ className, ...props }: React.ComponentProps<typeof BellIcon>) => (
  <BellIcon className={cn("text-rose-500", className)} {...props} />
)
// young 头像图标（SVG，含描边动画），尺寸由 className 控制，与其它卡片图标保持一致
export const YoungIcon = ({ className }: { className?: string }) => (
  <img src={youngIcon} alt="young" className={cn("object-contain", className)} />
)

// 图标组件集合
export const Icons = {
  // 电话图标
  phone: (props: IconProps) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  ),
  // Email 图标
  email: (props: IconProps) => (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
    </svg>
  ),
  // 博客图标（简洁文章样式）
  blog: (props: IconProps) => (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      {/* 文章主体 */}
      <rect x="4" y="4" width="16" height="16" rx="2" fill="none" stroke="currentColor" strokeWidth="2" />
      {/* 文章线条 */}
      <line x1="8" y1="8" x2="16" y2="8" stroke="currentColor" strokeWidth="2" />
      <line x1="8" y1="12" x2="16" y2="12" stroke="currentColor" strokeWidth="2" />
      <line x1="8" y1="16" x2="12" y2="16" stroke="currentColor" strokeWidth="2" />
      {/* 链接符号（表示博客可访问） */}
      <path d="M18 2v6h6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  ),
  // GitHub 图标（优化简洁版）
  gitHub: (props: IconProps) => (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  ),
  // X（原Twitter）图标
  x: (props: IconProps) => (
    <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" {...props}>
      <title>X</title>
      <path
        fill="currentColor"
        d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z"
      />
    </svg>
  ),
}
