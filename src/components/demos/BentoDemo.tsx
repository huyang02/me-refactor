import { FileTextIcon } from "@radix-ui/react-icons"
import { BentoCard, BentoGrid } from "@/components/ui/bento-grid"
import { OrbitingCirclesDemo } from "@/components/orbiting-circles-demo"
import { ComicText } from "@/components/ui/comic-text"
import { Birds } from "@/components/ui/birds"
import {
  ColorfulInputIcon,
  ColorfulGlobeIcon,
  ColorfulBellIcon,
  YoungIcon,
} from "@/components/icons"

// 功能卡片数据
const features = [
  {
    Icon: FileTextIcon,
    name: "Who am I?",
    description: "you can get to know me a little.",
    href: "/resume",
    cta: "HELLO",
    background: (
      <div className="absolute inset-0 overflow-hidden blur-[1.5px] opacity-30">
        <OrbitingCirclesDemo className="absolute inset-0" />
      </div>
    ),
    className: "lg:row-start-1 lg:row-end-4 lg:col-start-2 lg:col-end-3",
  },
  {
    Icon: ColorfulInputIcon,
    name: "Just for fun!",
    description: "I put some fun things on my website.",
    href: "/hover",
    cta: "Learn more",
    background: (
      <div className="absolute inset-0 flex items-center justify-center overflow-hidden blur-[4px] opacity-50 transition-all duration-500 group-hover:blur-none group-hover:opacity-100">
        <ComicText fontSize={5}>More Fun!</ComicText>
      </div>
    ),
    className: "lg:col-start-1 lg:col-end-2 lg:row-start-1 lg:row-end-3",
  },
  {
    Icon: ColorfulGlobeIcon,
    name: "Doraemon",
    description: "What's troubling you?",
    href: "https://doraemon.young04.top/",
    cta: "Learn more",
    newTab: true,
    "data-cursor": "mouse",
    background: <img className="absolute -top-20 -right-20 opacity-60" />,
    className: "lg:col-start-1 lg:col-end-2 lg:row-start-3 lg:row-end-4",
  },
  {
    Icon: YoungIcon,
    name: "Self-destruct",
    description: "I shall write you epistles.",
    href: "https://snap.young04.top",
    cta: "Pen",
    newTab: true,
    background: <Birds />,
    className: "lg:col-start-3 lg:col-end-3 lg:row-start-1 lg:row-end-2",
  },
  {
    Icon: ColorfulBellIcon,
    name: "Notifications",
    description:
      "Get notified when someone shares a file or mentions you in a comment.",
    href: "/notifications",
    cta: "Learn more",
    background: <img className="absolute -top-20 -right-20 opacity-60" />,
    className: "lg:col-start-3 lg:col-end-3 lg:row-start-2 lg:row-end-4",
  },
]

export function BentoDemo() {
  return (
    <BentoGrid className="lg:grid-rows-3">
      {features.map((feature) => (
        <BentoCard key={feature.name} {...feature} />
      ))}
    </BentoGrid>
  )
}
