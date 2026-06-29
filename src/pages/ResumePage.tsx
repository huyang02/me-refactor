import { useCallback } from "react"
import { OrbitingCirclesDemo } from "@/components/orbiting-circles-demo"
import { Highlighter } from "@/components/ui/highlighter"
import { BackButton } from "@/components/ui/back-button"

const experience = [
  {
    role: "Java 后端开发工程师",
    company: "子虚科技",
    period: "2024.07 - 2024.12",
    details: [
      "负责电商平台核心业务模块开发，使用 Spring Boot + MyBatis 构建 RESTful API，日均处理请求量 50 万+",
      "优化数据库查询性能，通过 Redis 缓存与 MySQL 索引优化，接口响应时间从 800ms 降低至 200ms",
      "设计并实现分布式锁机制，解决高并发场景下的库存扣减问题，保证数据一致性",
      "集成 Spring Cloud 微服务架构，使用 Nacos 作为注册中心，Gateway 实现统一路由与限流",
    ],
    highlightColor: "#FFD700",
  },
  {
    role: "全栈开发工程师",
    company: "Dorae解忧百宝袋",
    period: "2024.01 - 2024.06",
    details: [
      "独立开发基于 Gemini AI 的智能解忧应用，前端采用 React 19 + TypeScript，后端使用 Spring Boot + MyBatis Plus",
      "实现用户烦恼分析与道具推荐系统，集成 Gemini API 进行语义理解，支持历史记录管理与语音合成功能",
      "设计响应式 UI 界面，使用 Tailwind CSS + Framer Motion 构建动画效果，支持深色模式与移动端适配",
      "部署上线整套系统，实现用户增长 1000+，日均处理烦恼咨询 50+ 次，用户留存率达 85%",
    ],
    highlightColor: "#87CEEB",
  },
  {
    role: "校园技术负责人",
    company: "高校创新实验室",
    period: "2023.09 - 2024.06",
    details: [
      "带领 6 人团队完成智慧校园小程序全栈开发，后端使用 Spring Boot，用户量突破 5000+",
      "主导代码规范制定与 CI 流程建设，推动团队工程化实践，代码审查流程规范化",
      "使用 MySQL 设计数据库表结构，Redis 缓存热点数据，提升系统性能 35%",
      "举办 4 场技术分享，内容涵盖 Spring Boot 实战、微服务架构、前端性能优化等",
    ],
    highlightColor: "#98D8C8",
  },
]

const skills = [
  {
    name: "后端开发",
    items: ["Java", "Spring Boot", "Spring Cloud", "Spring MVC", "MyBatis"],
  },
  {
    name: "数据库与中间件",
    items: ["MySQL", "Redis", "MongoDB",  "Docker"],
  },
  {
    name: "前端开发",
    items: ["HTML5", "CSS3", "JavaScript", "TypeScript", "Tailwind CSS"],
  },
  {
    name: "框架与工具",
    items: ["React", "Next.js", "Vite", "React Query", "Spring Boot", "Spring Cloud", "Spring MVC", "MyBatis"],
  },
  {
    name: "工程能力",
    items: ["Git", "Maven", "Gradle", "Jenkins", "Vitest", "Playwright", "Ctrl+C/V"],
  },
]

const projects = [
  {
    title: "企业级电商平台后端系统",
    link: "https://gitee.com/young-h",
    description:
      "基于 Spring Boot + Spring Cloud 构建的微服务架构电商平台，包含商品管理、订单处理、支付集成、用户中心等核心模块，支持高并发与分布式部署。",
    highlights: [
      "采用 Spring Cloud Gateway 统一网关，Redis 缓存优化查询性能提升 60%",
      "集成 RabbitMQ 实现异步订单处理，MySQL 分库分表支撑百万级数据",
      "使用 Docker + Jenkins 实现 CI/CD 自动化部署，响应时间控制在 200ms 内",
    ],
    highlightColor: "#FF6B6B",
  },
  {
    title: "一瞬筏 · Handwritten Letter - 古风阅后即焚密信",
    link: "https://gitee.com/young-h",
    description:
      "独立设计并全栈开发的古风水墨书信化密信服务。选一张信纸、手写一段话，生成一封阅后即焚的密信链接发给对方；对方打开后看到的是宣纸上逐字手书的呈现，读完即焚、不可追溯。",
    highlights: [
      "前端：SvelteKit 2 + Svelte 5（Runes 响应式），自托管中文字体子集化（92 个 woff2），纯 JS 逐字计算坐标实现手书布局，支持横/竖排与长信自动分页",
      "后端：Rust + axum + redis（valkey），多阶段 Docker 构建最终镜像仅 ~24MB，适合 2GB 小服务器部署",
      "安全：客户端 AES-GCM 加密，密钥仅存于 URL # 片段，服务端零知识只存密文；支持按次数/时间过期"
    ],
    highlightColor: "#4ECDC4",
  },
  {
    title: "Dorae解忧百宝袋 - AI成长陪伴应用",
    link: "https://gitee.com/young-h",
    description:
      "基于 Gemini AI 的智能解忧应用，用户可以倾诉烦恼，AI 像哆啦A梦一样从百宝袋中推荐道具来解决问题。包含用户系统、历史记录、道具图鉴、语音合成等功能。",
    highlights: [
      "前端：React 19 + TypeScript + Vite + Tailwind CSS + Framer Motion，支持响应式设计与深色模式",
      "后端：Spring Boot + MyBatis Plus + MySQL，集成 Gemini API 实现智能道具推荐与语音合成",
      "功能：用户认证、烦恼分析、道具推荐、历史管理、语音播放、成长周报等完整功能体系"
    ],
    highlightColor: "#95E1D3",
  },
  {
    title: "智能课程助手",
    link: "https://gitee.com/young-h",
    description:
      "通过课程爬虫 + LLM Prompt，总结课堂重点并推送待办提醒，实现课表与学习效率的双提升。",
    highlights: ["调用 Claude API 生成课堂摘要", "适配移动端与桌面端双端界面"],
    highlightColor: "#F7DC6F",
  },
]

const readmeSummary = {
  title: "React + TypeScript + Vite",
  body: "This example is only for demonstration purposes, and not all of the content is true.",
  bullets: [
    "@vitejs/plugin-react 使用 Babel 或 SWC 提供快速刷新",
    "可根据 README 指引启用 React Compiler 或拓展 ESLint 配置",
    "适合快速搭建现代前端项目，再逐步引入所需能力"
  ],
}

const quickActions = [
  {
    label: "下载简历",
    onClick: () => window.open("https://young04.top/resume.pdf", "_blank"),
  },
  {
    label: "预约面试",
    onClick: () => window.open("mailto:501543470@qq.com?subject=Interview%20Request"),
  },
  {
    label: "关注更新",
    onClick: () => window.open("https://gitee.com/young-h", "_blank"),
  },
]

export default function ResumePage() {
  const handleAction = useCallback((fn: () => void) => {
    fn()
  }, [])

  return (
    <div className="min-h-screen w-full bg-white text-gray-900 dark:bg-neutral-950 dark:text-gray-100">
      <main className="mx-auto flex min-h-screen w-full max-w-6xl flex-col gap-12 px-4 py-12 sm:px-6 sm:py-16">
        <BackButton to="/" />

        <section className="relative left-1/2 w-screen -translate-x-1/2 overflow-hidden bg-white dark:bg-neutral-950">
          <OrbitingCirclesDemo className="h-[260px] w-full sm:h-[340px] md:h-[460px] lg:h-[520px]" />
        </section>

        <section className="rounded-3xl border border-gray-200 bg-white shadow-xl transition-all duration-300 ease-in-out hover:shadow-2xl dark:border-neutral-700 dark:bg-neutral-900">
          <div className="grid gap-10 p-8 sm:p-10 lg:grid-cols-2 lg:items-center">
            <div className="space-y-6">
              <div className="space-y-3">
                <p className="text-xs font-medium uppercase tracking-[0.35em] text-gray-500 dark:text-gray-400">个人简历</p>
                <h1 className="text-3xl font-semibold leading-tight text-gray-900 sm:text-4xl dark:text-gray-100">
                  Huyang· <Highlighter action="highlight" color="#FFD700" playOnHover={true}>Java 后端工程师</Highlighter>
                </h1>
                <p className="text-sm leading-6 text-gray-600 dark:text-gray-300">
                  专注于 <Highlighter action="underline" color="#4A90E2" playOnHover={true}>Java 后端开发</Highlighter>
                  与 <Highlighter action="underline" color="#50C878" playOnHover={true}>微服务架构</Highlighter>，
                  擅长 <Highlighter action="highlight" color="#FFE5B4" playOnHover={true}>Spring Boot、Spring Cloud</Highlighter> 技术栈，
                  拥有 <Highlighter action="underline" color="#FF6B6B" playOnHover={true}>高并发系统设计与优化</Highlighter> 经验，同时具备前端开发能力。
                </p>
              </div>
              <div className="flex flex-wrap gap-3 text-sm text-gray-500 dark:text-gray-400">
                <span>📍 江苏 · 可远程</span>
                <span>⏱️ 求职意向：Java 后端开发工程师</span>
                <span>📧 <a className="underline transition-colors hover:text-gray-900 dark:hover:text-white" href="mailto:501543470@qq.com">501543470@qq.com</a></span>
                <span>📞 <a className="underline transition-colors hover:text-gray-900 dark:hover:text-white" href="tel:18115688557">181-1568-8557</a></span>
              </div>
              <div className="flex flex-wrap gap-3">
                {quickActions.map((action) => (
                  <button
                    key={action.label}
                    onClick={() => handleAction(action.onClick)}
                    className="rounded-full border border-gray-300 px-5 py-2 text-xs uppercase tracking-[0.2em] text-gray-600 transition-all duration-300 ease-in-out hover:scale-105 hover:border-gray-900 hover:bg-gray-900 hover:text-white hover:shadow-md dark:border-neutral-600 dark:text-gray-300 dark:hover:border-gray-100 dark:hover:bg-gray-100 dark:hover:text-gray-900"
                  >
                    {action.label}
                  </button>
                ))}
              </div>
            </div>
            <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-all duration-300 ease-in-out hover:shadow-lg hover:border-gray-300 dark:border-neutral-700 dark:bg-neutral-800">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">README</h2>
              <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">{readmeSummary.body}</p>
              <ul className="mt-4 space-y-2 text-sm text-gray-600 dark:text-gray-300">
                {readmeSummary.bullets.map((item) => (
                  <li key={item} className="flex items-start gap-2 transition-colors hover:text-gray-900 dark:hover:text-white">
                    <span className="mt-1 inline-block size-1.5 rounded-full bg-gray-900 dark:bg-gray-100" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="rounded-3xl border border-gray-200 bg-white p-10 shadow-sm transition-all duration-300 ease-in-out hover:shadow-lg dark:border-neutral-700 dark:bg-neutral-900">
          <h2 className="text-2xl font-semibold">核心技能</h2>
          <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {skills.map((skill) => (
              <div
                key={skill.name}
                className="rounded-2xl border border-gray-100 bg-gray-50 p-6 shadow-inner transition-all duration-300 ease-in-out hover:border-gray-200 hover:bg-white hover:shadow-lg cursor-pointer dark:border-neutral-800 dark:bg-neutral-800 dark:hover:border-neutral-600 dark:hover:bg-neutral-700"
              >
                <h3 className="text-lg font-semibold text-gray-900 transition-colors hover:text-gray-700 dark:text-gray-100 dark:hover:text-white">
                  {skill.name}
                </h3>
                <p className="mt-3 text-sm leading-6 text-gray-600 dark:text-gray-300">{skill.items.join(" · ")}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-3xl border border-gray-200 bg-white p-10 shadow-sm transition-all duration-300 ease-in-out hover:shadow-lg dark:border-neutral-700 dark:bg-neutral-900">
          <h2 className="text-2xl font-semibold">项目经历</h2>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {projects.map((project) => (
              <article
                key={project.title}
                className="flex h-full flex-col gap-4 rounded-2xl border border-gray-100 bg-gray-50 p-6 shadow-inner transition-all duration-300 ease-in-out hover:border-gray-200 hover:bg-white hover:shadow-xl cursor-pointer dark:border-neutral-800 dark:bg-neutral-800 dark:hover:border-neutral-600 dark:hover:bg-neutral-700"
              >
                <header className="flex items-start justify-between gap-3">
                  <h3 className="text-lg font-semibold text-gray-900 transition-colors hover:text-gray-700 dark:text-gray-100 dark:hover:text-white">
                    <Highlighter action="highlight" color={project.highlightColor} playOnHover={true}>
                      {project.title}
                    </Highlighter>
                  </h3>
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs uppercase tracking-[0.2em] text-gray-500 transition-all duration-300 ease-in-out hover:scale-110 hover:text-gray-900 hover:underline dark:text-gray-400 dark:hover:text-white"
                  >
                    查看项目
                  </a>
                </header>
                <p className="flex-1 text-sm leading-6 text-gray-600 dark:text-gray-300">{project.description}</p>
                <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
                  {project.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2 transition-colors hover:text-gray-900">
                      <span className="mt-1 inline-block size-1.5 rounded-full bg-gray-900 transition-transform hover:scale-125 dark:bg-gray-100" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="rounded-3xl border border-gray-200 bg-white p-10 shadow-sm transition-all duration-300 ease-in-out hover:shadow-lg dark:border-neutral-700 dark:bg-neutral-900">
          <h2 className="text-2xl font-semibold">工作 / 实践经历</h2>
          <div className="mt-6 space-y-6">
            {experience.map((item) => (
              <article
                key={item.role}
                className="rounded-2xl border border-gray-100 bg-gray-50 p-6 shadow-inner transition-all duration-300 ease-in-out hover:border-gray-200 hover:bg-white hover:shadow-lg cursor-pointer dark:border-neutral-800 dark:bg-neutral-800 dark:hover:border-neutral-600 dark:hover:bg-neutral-700"
              >
                <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 transition-colors hover:text-gray-700 dark:text-gray-100 dark:hover:text-white">
                      <Highlighter action="box" color={item.highlightColor} strokeWidth={2} playOnHover={true}>
                        {item.role}
                      </Highlighter>
                    </h3>
                    <p className="text-sm text-gray-500 transition-colors hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200">{item.company}</p>
                  </div>
                  <span className="text-xs uppercase tracking-[0.25em] text-gray-500 transition-colors hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200">
                    {item.period}
                  </span>
                </div>
                <ul className="mt-4 space-y-2 text-sm leading-6 text-gray-600 dark:text-gray-300">
                  {item.details.map((detail) => (
                    <li key={detail} className="flex items-start gap-2 transition-colors hover:text-gray-900">
                      <span className="mt-1 inline-block size-1.5 rounded-full bg-gray-900 transition-transform hover:scale-125 dark:bg-gray-100" />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <footer className="rounded-3xl border border-gray-200 bg-white p-10 text-sm text-gray-500 shadow-sm transition-all duration-300 ease-in-out hover:shadow-md hover:border-gray-300 dark:border-neutral-700 dark:bg-neutral-900 dark:text-gray-400">
          <p className="transition-colors hover:text-gray-700 dark:hover:text-gray-200">This is a demo version. Still in progress — minor bugs may exist.</p>
        </footer>
      </main>
    </div>
  )
}
