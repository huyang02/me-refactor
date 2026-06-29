import { useEffect } from "react"
import { SmoothCursor } from "@/components/ui/smooth-cursor"
import { Divider } from "@/components/ui/divider"
import { MarqueeDemo } from "@/components/demos/MarqueeDemo"
import { BentoDemo } from "@/components/demos/BentoDemo"
import { MeteorDemo } from "@/components/demos/MeteorDemo"
import { DockDemo } from "@/components/demos/DockDemo"
import ResumePage from "@/pages/ResumePage"
import HoverPage from "@/pages/HoverPage"
import FancyPage from "@/pages/FancyPage"
import NotificationsPage from "@/pages/NotificationsPage"
import DoraemonApp from "@/DoraePages/index"

export function MainApp() {
  useEffect(() => {
    const style = document.createElement('style');
    style.textContent = `* { cursor: none !important; }`;
    document.head.appendChild(style);

    // 组件卸载时移除样式
    return () => {
      document.head.removeChild(style);
    };
  }, []);

  return (
    <div className="w-full mx-auto py-4 px-4">
      <MeteorDemo />
      {/* 流星雨效果 + 主题切换按钮 */}
      <DockDemo />
      {/* 底部 Dock 联系方式 */}
      <MarqueeDemo />
      {/* 跑马灯 */}
      <Divider className="my-8 sm:my-12" />
      {/* 渐变细线分隔 */}
      <BentoDemo />
      {/* 功能卡片网格 */}
      <SmoothCursor />
      {/* 自定义跟随光标 */}
    </div>
  )
}

const App = () => {
  if (typeof window !== "undefined") {
    // 获取不含 base 前缀的路径
    const getRoutePath = () => {
      const base = import.meta.env.BASE_URL || '/'
      let pathname = window.location.pathname
      if (base !== '/' && pathname.startsWith(base)) {
        pathname = pathname.slice(base.length - 1)
      }
      return pathname
    }

    const routePath = getRoutePath()

    if (routePath === "/resume") {
      return <ResumePage />
    }
    if (routePath === "/hover") {
      return <HoverPage />
    }
    if (routePath === "/fancy") {
      return <FancyPage />
    }
    if (routePath === "/notifications") {
      return <NotificationsPage />
    }
    if (routePath === "/Doraemon") {
      return <DoraemonApp />
    }
  }
  return <MainApp />
}

export default App
