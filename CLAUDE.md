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

## DoraePages 模块 - 哆啦A梦解忧百宝袋应用

`DoraePages` 是一个独立的应用模块，实现了一个基于 Gemini AI 的成长型陪伴应用。用户可以向哆啦A梦倾诉烦恼，AI 会像哆啦A梦一样从百宝袋中拿出道具来帮助用户解决问题。

### 目录结构

```
src/DoraePages/
├── index.tsx               # 主应用入口，路由管理
├── Doraemon.tsx            # 原型应用（旧版本，包含所有功能）
├── LoginPage.tsx           # 登录/注册页面
├── HomePage.tsx            # 主页 - 提交烦恼
├── ResultPage.tsx          # 结果页 - 展示AI推荐的道具
├── HistoryPage.tsx         # 历史记录页
├── CollectionPage.tsx      # 道具图鉴页
├── api.ts                  # API 服务层
└── types.ts                # TypeScript 类型定义
```

### 页面功能详解

#### 1. **index.tsx** - 主应用入口和路由管理
**作用**: 
- 整个应用的主入口组件，管理全局状态和页面路由
- 处理用户登录状态检查和持久化
- 管理页面导航逻辑（登录、主页、结果页、历史、收藏）

**核心功能**:
- 用户身份验证和会话管理
- 页面类型切换（`PageType`: `'login' | 'home' | 'result' | 'history' | 'collection'`）
- 登录/登出处理
- 展示底部导航栏（仅登录后可见）

**状态管理**:
```typescript
- user: User | null          // 当前用户信息
- authToken: string          // JWT 认证令牌
- currentPage: PageType      // 当前页面类型
- currentGadget: Gadget      // 当前推荐的道具
- currentWorry: string       // 当前提交的烦恼
- currentRecordId: string    // 当前记录ID
```

---

#### 2. **LoginPage.tsx** - 登录/注册页面
**作用**: 
- 应用的欢迎页面，提供用户登录和自动注册功能
- 展示哆啦A梦的头像和铃铛装饰元素

**核心功能**:
- 用户名输入 + 表单验证
- 调用 `/auth/login` API
- 自动保存 token 和用户信息到 localStorage
- 首次使用自动注册新用户

**UI 特色**:
- 渐变蓝色背景 + 旋转圆圈装饰
- DoraemonHead 组件 (大号)
- Bell 组件 (铃铛)
- 响应式卡片布局

---

#### 3. **HomePage.tsx** - 主页/烦恼提交页面
**作用**: 
- 用户提交烦恼的主要交互界面
- 欢迎用户并引导输入

**核心功能**:
- 多行文本输入框 (textarea)，用于描述烦恼
- 调用 `submitWorry(content)` API
- 提交成功后触发 `onWorrySubmitted` 回调，跳转到结果页面
- 消耗铜锣烧提示

**UI 特色**:
- 对话气泡样式的欢迎语
- 带占位符提示的大型文本输入区域
- 「召唤道具」按钮 + 加载动画

---

#### 4. **ResultPage.tsx** - 道具展示结果页
**作用**: 
- 展示 AI 推荐的道具详情
- 提供更换道具和语音播放功能

**核心功能**:
- 展示道具卡片：emoji、名称、描述、类型
- 展示哆啦A梦的对话（dialogue）
- **更换道具**: 调用 `regenerateGadget(recordId)` API 获取新道具
- **语音播放**: 调用 `generateTTS(dialogue)` API 生成并播放哆啦A梦的语音
- 返回主页按钮

**UI 特色**:
- 大型道具卡片（emoji + 描述）
- 对话气泡展示 AI 生成的解决方案
- 语音播放/停止按钮
- 更换道具动画效果

**交互流程**:
```
用户提交烦恼 → AI 推荐道具 → 展示在此页
   ↓
可选：更换道具 / 播放语音 / 返回主页
```

---

#### 5. **HistoryPage.tsx** - 历史记录页面
**作用**: 
- 查看用户的所有历史烦恼和对应的道具推荐
- 管理历史记录（删除）
- 生成周报总结

**核心功能**:
- 调用 `getWorryHistory(page, pageSize)` API 加载历史列表
- 显示每条记录的：日期、烦恼内容、道具信息
- **删除记录**: 调用 `deleteWorry(recordId)` API
- **生成周报**: 调用 `generateWeeklyReport()` API，AI 总结用户一周的烦恼和成长

**UI 特色**:
- 时间线样式的历史记录列表
- 道具卡片小型版展示
- 周报生成按钮 + 周报内容展示弹窗

---

#### 6. **CollectionPage.tsx** - 道具图鉴/收藏页面
**作用**: 
- 展示用户已解锁的所有道具图鉴
- 提供道具详情查看

**核心功能**:
- 调用 `getGadgetCollection()` API 获取道具列表
- 显示已解锁道具数量 / 总道具数量
- 点击道具卡片查看详细信息（弹窗）

**UI 特色**:
- 网格布局展示道具卡片
- 每个道具显示：emoji、名称、类型、首次获得时间
- 详情弹窗展示完整描述

---

#### 7. **Doraemon.tsx** - 原型应用（旧版本）
**作用**: 
- 这是重构前的单页面原型应用，包含所有功能在一个文件中
- 仅作为参考，不在新版应用中使用

**包含功能**:
- 登录/登出
- 提交烦恼
- 查看历史
- 道具图鉴
- 语音播放
- 周报生成

**注**: 新版应用已将这些功能拆分到独立的页面组件中。

---

### API 服务层 (api.ts)

提供统一的后端 API 调用接口：

| API 方法 | 功能 | 端点 |
|---------|------|------|
| `login(username)` | 用户登录/注册 | `POST /auth/login` |
| `logout()` | 退出登录 | `POST /auth/logout` |
| `submitWorry(content, forceGadgetName?)` | 提交烦恼，获取道具推荐 | `POST /worries` |
| `regenerateGadget(recordId)` | 更换道具 | `POST /worries/:id/regenerate` |
| `getWorryHistory(page, pageSize, gadgetName?)` | 获取历史记录 | `GET /worries` |
| `deleteWorry(recordId)` | 删除历史记录 | `DELETE /worries/:id` |
| `getGadgetCollection()` | 获取道具图鉴 | `GET /gadgets/collection` |
| `generateTTS(text)` | 生成语音 | `POST /tts/generate` |
| `generateWeeklyReport()` | 生成AI周报 | `POST /reports/weekly` |

**配置**:
- Base URL: `https://api.doraemon-pocket.com/v1`
- 认证方式: Bearer Token (JWT)
- Token 存储: localStorage

---

### 类型定义 (types.ts)

核心数据结构：

```typescript
// 道具
interface Gadget {
    name: string;              // 道具名称
    emoji: string;             // 道具图标
    description: string;       // 道具描述
    dialogue: string;          // 哆啦A梦的对话
    type: string;              // 道具类型（学习、交通、生活等）
    color: string;             // 卡片背景色
    firstObtainedAt?: string;  // 首次获得时间
}

// 历史记录
interface HistoryRecord {
    id: string;
    date: string;
    worry: string;             // 用户的烦恼
    gadget: Gadget;            // AI推荐的道具
    createTime?: string;
}

// 用户
interface User {
    id: string;
    nickname: string;          // 用户昵称
    dorayakiCount: number;     // 铜锣烧余额
    role: string;
}
```

---

### 应用流程图

```
1. 用户访问应用
   ↓
2. LoginPage - 输入用户名登录/注册
   ↓
3. HomePage - 提交烦恼
   ↓
4. AI 处理 (Gemini API)
   ↓
5. ResultPage - 展示推荐道具
   ├─ 播放语音
   ├─ 更换道具
   └─ 返回主页
   
侧边功能:
- HistoryPage - 查看历史 + 生成周报
- CollectionPage - 查看道具图鉴
- 退出登录
```

---

### 技术亮点

1. **AI 集成**: 使用 Gemini API 实现道具推荐和周报生成
2. **语音合成**: TTS API 生成哆啦A梦语音
3. **状态管理**: 使用 React Hooks 管理页面状态和导航
4. **类型安全**: 完整的 TypeScript 类型定义
5. **API 抽象**: 统一的 API 服务层，支持认证和错误处理
6. **用户体验**: 加载状态、错误提示、动画效果

---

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
