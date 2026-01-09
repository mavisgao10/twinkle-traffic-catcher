# Twinkle流量捕手 - 项目迁移完成

## 项目概述

**Twinkle流量捕手**是一个面向短视频与小红书团队的专业内容分析与创作平台，集成了产品库管理、全网爆款拆解、AI脚本生成及电商引流转化工具。

## 技术栈

- **前端框架**: React 19.2.3
- **构建工具**: Vite 6.4.1
- **语言**: TypeScript 5.8.3
- **UI组件**: Lucide React (图标库)
- **AI服务**: Google Gemini API (@google/genai)

## 项目结构

```
twinkle/
├── src/
│   ├── components/          # React组件
│   │   ├── ContentAnalyzer.tsx    # 内容分析器
│   │   ├── ProductManager.tsx     # 产品管理器
│   │   ├── ScriptEditor.tsx       # 脚本编辑器
│   │   └── Sidebar.tsx            # 侧边栏导航
│   ├── services/            # 服务层
│   │   └── geminiService.ts       # Gemini AI服务
│   ├── constants.tsx        # 常量定义
│   ├── types.ts            # TypeScript类型定义
│   └── index.tsx           # 应用入口
├── index.html              # HTML模板
├── package.json            # 项目依赖
├── tsconfig.json           # TypeScript配置
├── vite.config.ts          # Vite配置
├── metadata.json           # 项目元数据
├── .env.local             # 环境变量配置
├── .gitignore             # Git忽略文件
└── README.md              # 项目说明

```

## 核心功能模块

### 1. 产品库管理 (ProductManager)
- 支持多品牌产品管理（美的COLMO、小天鹅等）
- 产品特性标签化管理
- 目标受众分析
- 产品昵称管理

### 2. 内容分析器 (ContentAnalyzer)
- **视频爆款TOP10分析**：分析抖音等平台的热门视频
- **图文爆款TOP10分析**：分析小红书等平台的热门图文
- **全网热榜监控**：实时监控6大平台热点话题
  - 抖音、小红书、微博、视频号、快手、B站
- **DNA拆解**：深度拆解爆款内容的视觉语言、信息密度、音频内容等

### 3. AI脚本生成器 (ScriptEditor)
- 基于Gemini AI的智能脚本生成
- 支持视频脚本和图文脚本
- 场景化推荐（季节、天气、使用场景）
- 一键生成功能，支持：
  - 品牌/系列/型号选择
  - 产品特性筛选
  - 目标受众定位
  - 热点话题关联

### 4. 热点蹭流策略
- **宽流量切入**：利用社会化话题拉高流量池
- **深度转化**：精准植入产品卖点
- **风险规避**：自动识别违禁词和合规风险
- **情境耦合**：自动匹配季节、天气、场景

## 快速开始

### 1. 安装依赖

```bash
npm install
```

### 2. 配置API密钥

编辑 `.env.local` 文件，设置您的Gemini API密钥：

```
GEMINI_API_KEY=your_actual_api_key_here
```

### 3. 启动开发服务器

```bash
npm run dev
```

应用将在 `http://localhost:5173` 启动。

### 4. 构建生产版本

```bash
npm run build
```

构建产物将输出到 `dist/` 目录。

### 5. 预览生产版本

```bash
npm run preview
```

## 环境要求

- **Node.js**: 建议使用 v18 或更高版本
- **npm**: v9 或更高版本
- **浏览器**: 现代浏览器（Chrome、Firefox、Safari、Edge）

## 权限需求

根据 `metadata.json`，应用需要以下权限：
- **camera**: 摄像头权限（用于视频拍摄功能）
- **microphone**: 麦克风权限（用于音频录制功能）

## 用户角色系统

项目内置了完整的用户角色管理系统：

- **SUPER_ADMIN**: 超级管理员（完全权限）
- **ADMIN**: 管理员（管理权限）
- **EDITOR**: 编辑（内容编辑权限）
- **VIEWER**: 查看者（只读权限）

## 支持的平台

### 内容发布平台
- 抖音 (Douyin)
- 小红书 (XHS)
- 微博 (Weibo)
- 视频号 (VideoAccount)
- 快手 (Kuaishou)
- B站 (Bilibili)

### 创作者类型识别
- 新闻媒体 (NEWS_MEDIA)
- 网红达人 (INFLUENCER)
- 普通用户 (ORDINARY_USER)
- 品牌官方 (BRAND_OFFICIAL)

## 数据模型

### 核心类型定义

详见 `src/types.ts`，包括：

- **Product**: 产品信息模型
- **ViralTopic**: 爆款话题模型
- **HotListItem**: 热榜条目模型
- **ScriptOutput**: 脚本输出模型
- **DNAStep**: DNA拆解步骤模型
- **TrendAnalysis**: 趋势分析模型

## AI服务集成

项目使用Google Gemini API进行智能脚本生成，主要功能：

- 基于爆款内容分析生成脚本
- 结合产品特性进行个性化推荐
- 支持多平台内容适配
- 场景化内容优化

## 开发注意事项

1. **TypeScript类型检查**: 项目使用严格的TypeScript配置，确保类型安全
2. **组件化开发**: 所有UI组件都采用React函数组件+Hooks模式
3. **状态管理**: 使用React useState和useMemo进行状态管理
4. **API调用**: 所有AI服务调用都封装在 `geminiService.ts` 中

## 已知问题

- TypeScript编译时会有React key属性的类型警告，不影响运行
- 需要有效的Gemini API密钥才能使用AI脚本生成功能

## 后续优化建议

1. 添加数据持久化（LocalStorage或后端API）
2. 实现用户认证和权限控制
3. 添加更多平台支持
4. 优化移动端响应式布局
5. 添加数据导出功能（Excel/CSV）
6. 集成更多AI模型选择

## 迁移完成清单

- ✅ 项目目录结构创建
- ✅ 所有源代码文件迁移
- ✅ 配置文件迁移（package.json, tsconfig.json, vite.config.ts）
- ✅ 依赖安装完成
- ✅ 环境变量配置文件创建
- ✅ .gitignore文件创建
- ✅ 项目文档生成

## 联系与支持

如有问题，请查看项目README.md或联系开发团队。

---

**迁移时间**: 2026年1月9日  
**项目版本**: 0.0.0  
**迁移状态**: ✅ 完成
