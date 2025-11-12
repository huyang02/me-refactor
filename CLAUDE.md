# CLAUDE.md - 项目文档

## 项目概述

这是一个基于 React + TypeScript + Vite 的现代化前端项目，使用 Magic UI 组件库构建个人展示网站/作品集。项目展示了学生的学习历程、项目经验和技术能力。

## 技术栈

### 核心框架
- **React 19.1.1** - UI 框架
- **TypeScript 5.9.3** - 类型安全
- **Vite 7.1.7** - 构建工具和开发服务器

### UI 和样式
- **Tailwind CSS 4.1.16** - 原子化 CSS 框架
- **Framer Motion 12.23.24** - 动画库
- **Radix UI** - 无障碍的 UI 组件基础库
- **Lucide React** - 图标库
- **class-variance-authority** - 组件变体管理
- **clsx & tailwind-merge** - 类名管理工具

### 开发工具
- **ESLint** - 代码检查
- **TypeScript ESLint** - TypeScript 代码检查
- **pnpm** - 包管理器

## 项目结构

```
magic/
├── src/
│   ├── assets/           # 静态资源（图片等）
│   │   └── img/         # 图片资源
│   ├── components/       # React 组件
│   │   ├── ui/          # UI 组件库
│   │   │   ├── animated-theme-toggler.tsx  # 主题切换器
│   │   │   ├── bento-grid.tsx              # Bento 网格布局
│   │   │   ├── button.tsx                  # 按钮组件
│   │   │   ├── dock.tsx                    # Dock 导航栏
│   │   │   ├── marquee.tsx                 # 跑马灯效果
│   │   │   ├── meteors.tsx                 # 流星效果
│   │   │   ├── orbiting-circles.tsx        # 环绕圆圈动画
│   │   │   └── smooth-cursor.tsx           # 平滑光标
│   │   └── orbiting-circles-demo.tsx       # 环绕圆圈示例
│   ├── lib/              # 工具函数
│   ├── pages/            # 页面组件
│   │   └── ResumePage.tsx                  # 简历页面
│   ├── App.tsx           # 主应用组件
│   ├── App.css           # 应用样式
│   ├── index.css         # 全局样式
│   └── main.tsx          # 应用入口
├── public/               # 公共静态资源
├── components.json       # shadcn/ui 配置
├── index.html            # HTML 入口
├── package.json          # 项目依赖配置
├── tsconfig.json         # TypeScript 配置
├── tsconfig.app.json     # 应用 TypeScript 配置
├── tsconfig.node.json    # Node TypeScript 配置
├── vite.config.ts        # Vite 配置
└── README.md             # 项目说明

```

## 核心功能模块

### 1. 主页展示 (App.tsx)
- **时间线卡片展示**: 展示从大一到大三的学习历程
- **Marquee 滚动**: 使用跑马灯效果展示多个时期的信息卡片
- **Bento Grid 布局**: 现代化的卡片网格布局
- **动画效果**: 流星、环绕圆圈等视觉效果

### 2. 简历页面 (ResumePage.tsx)
- 专门的简历展示页面
- 路由路径: `/resume`

### 3. UI 组件库

#### 动画组件
- **OrbitingCircles**: 环绕圆圈动画，用于展示技术图标或 Logo
- **Meteors**: 流星雨背景效果
- **Marquee**: 自动滚动的内容展示
- **SmoothCursor**: 自定义光滑光标效果

#### 功能组件
- **AnimatedThemeToggler**: 带动画的深色/浅色主题切换器
- **BentoGrid**: Bento 风格的网格布局系统
- **Dock**: macOS 风格的 Dock 导航栏
- **Button**: 基础按钮组件

## 数据结构

### Reviews (时间线数据)
```typescript
interface Review {
  name: string        // 时期名称 (如 "Freshman Year")
  username: string    // 时间范围 (如 "2023/9—2024/1")
  body: string        // 描述内容
  img: string         // 配图
}
```

当前包含 6 个时间节点:
1. 大一 (2023/9—2024/1) - 社团和志愿活动
2. 大二上学期 (2024/2—2025/6) - 学习专业知识，评奖评优
3. 大二下学期 (2025/9—2026/1) - 科研项目和创新
4. 大三上学期 (2025/2—2025/6) - 深入学习 Spring, React, MySQL, MyBatis
5. 大三下学期 (2025/9—2026/1) - 网站搭建，考研准备
6. 个人信息 - 生日和网站介绍

## 开发命令

```bash
# 安装依赖
pnpm install

# 启动开发服务器
pnpm dev

# 构建生产版本
pnpm build

# 代码检查
pnpm lint

# 预览生产构建
pnpm preview
```

## 项目特点

### 1. 现代化技术栈
- 使用最新的 React 19 和相关生态工具
- TypeScript 提供完整的类型安全
- Vite 提供极速的开发体验

### 2. 精美的动画效果
- Framer Motion 实现流畅的页面动画
- 自定义的视觉效果（流星、环绕圆圈）
- 平滑的用户交互体验

### 3. 响应式设计
- 基于 Tailwind CSS 的响应式布局
- 支持深色/浅色主题切换
- 移动端友好

### 4. 组件化架构
- 可复用的 UI 组件库
- 清晰的组件分层
- 易于维护和扩展

## 代码风格和约定

### 组件规范
- 使用函数式组件和 Hooks
- 优先使用 TypeScript 接口定义 props
- 组件文件名使用 PascalCase (如 `BentoGrid.tsx`)

### 样式规范
- 使用 Tailwind CSS 工具类
- 使用 `cn()` 工具函数合并类名
- 支持深色模式 (使用 `dark:` 前缀)

### 文件组织
- UI 组件放在 `src/components/ui/`
- 页面组件放在 `src/pages/`
- 工具函数放在 `src/lib/`
- 静态资源放在 `src/assets/`

## 开发注意事项

### 1. 路径别名
项目使用 `@/` 作为 `src/` 的别名，配置在 `tsconfig.json` 中。

### 2. 图片资源
- 所有图片资源存储在 `src/assets/img/` 目录
- 使用 ES6 import 导入图片资源
- 图片文件包括时间线卡片图片和个人照片

### 3. 主题支持
- 项目支持浅色/深色主题切换
- 使用 Tailwind 的 `dark:` 模式
- 主题切换通过 `AnimatedThemeToggler` 组件实现

### 4. 动画性能
- Framer Motion 动画优化性能
- 使用 `will-change` 和 GPU 加速
- 注意移动端性能表现

## 未来扩展方向

1. **路由系统**: 当前使用简单的路径判断，可以升级为 React Router
2. **状态管理**: 如果应用复杂度增加，可考虑引入状态管理库
3. **国际化**: 添加多语言支持
4. **后端集成**: 连接后端 API 实现动态内容
5. **SEO 优化**: 添加 meta 标签和结构化数据
6. **单元测试**: 添加组件测试覆盖

## 项目目标

这是一个个人展示网站，主要目标是:
- 展示个人学习历程和成长轨迹
- 展示技术能力和项目经验
- 提供简历和联系方式
- 学习和实践现代前端技术栈

## 相关链接

- [Vite 文档](https://vitejs.dev/)
- [React 文档](https://react.dev/)
- [Tailwind CSS 文档](https://tailwindcss.com/)
- [Framer Motion 文档](https://www.framer.com/motion/)
- [Radix UI 文档](https://www.radix-ui.com/)

---

最后更新时间: 2025-11-10
