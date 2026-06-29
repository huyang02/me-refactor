import { cn } from "@/lib/utils"
import { Marquee } from "@/components/ui/marquee"
import image1 from "@/assets/img/1.jpeg"
import image2 from "@/assets/img/2.jpeg"
import image3 from "@/assets/img/3.jpeg"
import image4 from "@/assets/img/4.jpeg"
import image5 from "@/assets/img/5.jpeg"
import youngImage from "@/assets/img/young.jpg"

const reviews = [
  {
    name: "Freshman Year",
    username: "2023/9—2024/1",
    body: "积极参加社团和志愿活动，为学院项目提供服务。",
    img: image1,
  },
  {
    name: "Sophomore Fall Semester",
    username: "2024/2—2025/6",
    body: "学习专业知识，评奖评优，参加竞赛并获得奖项。",
    img: image2,
  },
  {
    name: "Sophomore Spring Semester",
    username: "2025/9—2026/1",
    body: "学习科研项目，主导创新项目并参与学校项目",
    img: image3,
  },
  {
    name: "Junior Fall Semester",
    username: "2025/2—2025/6",
    body: "拓展学习专业知识，Spring,React,mysql,Mybaits",
    img: image4,
  },
  {
    name: "Junior Spring Semester",
    username: "2025/9—2026/1",
    body: "注重兴趣发展，搭建网站，考研准备",
    img: image5,
  },
  {
    name: "Young",
    username: "@Just",
    body: "My website—Hope you like it!",
    img: youngImage,
  },
]

const firstRow = reviews.slice(0, reviews.length / 2)
const secondRow = reviews.slice(reviews.length / 2)

// 评论卡片组件
const ReviewCard = ({
  img,
  name,
  username,
  body,
}: {
  img: string
  name: string
  username: string
  body: string
}) => {
  return (
    <figure
      className={cn(
        "relative h-full w-64 cursor-pointer overflow-hidden rounded-xl border p-4",
        // light styles
        "border-gray-950/[.1] bg-gray-950/[.01] hover:bg-gray-950/[.05]",
        // dark styles
        "dark:border-gray-50/[.1] dark:bg-gray-50/[.10] dark:hover:bg-gray-50/[.15]"
      )}
    >
      <div className="flex flex-row items-center gap-2">
        <img className="rounded-full" width="32" height="32" alt="" src={img} />
        <div className="flex flex-col">
          <figcaption className="text-sm font-medium dark:text-white">
            {name}
          </figcaption>
          <p className="text-xs font-medium dark:text-white/40">{username}</p>
        </div>
      </div>
      <blockquote className="mt-2 text-sm">{body}</blockquote>
    </figure>
  )
}

export function MarqueeDemo() {
  return (
    <div className="relative flex w-full flex-col items-center justify-center overflow-hidden">
      <Marquee pauseOnHover className="[--duration:20s]">
        {firstRow.map((review) => (
          <ReviewCard key={review.username} {...review} />
        ))}
      </Marquee>
      <Marquee reverse pauseOnHover className="[--duration:20s]">
        {secondRow.map((review) => (
          <ReviewCard key={review.username} {...review} />
        ))}
      </Marquee>
      <div className="from-background pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r"></div>
      <div className="from-background pointer-events-none absolute inset-y-0 right-0 w-1/4 bg-gradient-to-l"></div>
    </div>
  )
}
