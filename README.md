# React 3D Game Scaffold

🎮 一个现代化的React + 3D游戏开发脚手架，基于React、TypeScript和Three.js构建。

## ✨ 特性

- 🚀 **快速开始** - 一键创建项目，自动配置开发环境
- 🎯 **现代技术栈** - React 18 + TypeScript + Three.js + React Three Fiber
- 🎨 **美观界面** - 基于Tailwind CSS的现代化UI设计
- 🔧 **开发工具** - 集成ESLint、Prettier、热重载等开发工具
- 📱 **响应式设计** - 支持桌面和移动设备
- 🎲 **示例丰富** - 提供多种3D游戏开发示例
- 📚 **完整文档** - 详细的API文档和开发指南

## 🛠️ 技术栈

- **前端框架**: React 18 + TypeScript
- **3D引擎**: Three.js + React Three Fiber + React Three Drei
- **状态管理**: Zustand
- **路由管理**: React Router
- **样式方案**: Tailwind CSS
- **构建工具**: Vite
- **代码规范**: ESLint + Prettier

## 📦 快速开始

### 安装依赖

```bash
pnpm install
```

### 启动开发服务器

```bash
pnpm dev
```

访问 [http://localhost:5173](http://localhost:5173) 查看应用。

### 构建生产版本

```bash
pnpm build
```

### 预览生产版本

```bash
pnpm preview
```

## 📁 项目结构

```
src/
├── components/          # React组件
│   ├── Scene/          # 3D场景组件
│   │   ├── Scene.tsx           # 主场景组件
│   │   ├── GameObject3D.tsx    # 3D游戏对象
│   │   ├── SceneCamera.tsx     # 相机控制
│   │   └── SceneLighting.tsx   # 光照设置
│   ├── UI/             # 用户界面组件
│   │   ├── GameControls.tsx    # 游戏控制面板
│   │   ├── ScenePanel.tsx      # 场景管理面板
│   │   └── LoadingSpinner.tsx  # 加载动画
│   └── Game/           # 游戏逻辑组件
├── hooks/              # 自定义Hooks
│   ├── useScene.ts     # 场景管理Hook
│   ├── useGameState.ts # 游戏状态Hook
│   └── useAssets.ts    # 资源加载Hook
├── pages/              # 页面组件
│   ├── Home.tsx        # 主页
│   ├── Playground.tsx  # 游戏场景
│   ├── Examples.tsx    # 示例展示
│   └── Docs.tsx        # 文档页面
├── store/              # 状态管理
│   └── index.ts        # Zustand Store
├── types/              # TypeScript类型定义
│   └── index.ts        # 核心类型
└── utils/              # 工具函数
```

## 🎮 核心功能

### 3D场景管理

- 创建和管理3D对象
- 相机控制和视角切换
- 光照系统配置
- 材质和纹理管理

### 游戏状态管理

- 游戏运行状态控制
- 分数和等级系统
- 实时状态更新

### 资源加载

- 支持GLTF/GLB、FBX、OBJ模型格式
- 纹理和音频文件加载
- 加载进度显示
- 资源缓存管理

## 🔧 API 参考

### useScene Hook

场景管理Hook，提供场景对象的增删改查功能。

```typescript
const {
  objects,        // 场景中的所有对象
  scene,          // 场景配置
  addObject,      // 添加对象
  removeObject,   // 删除对象
  updateObject,   // 更新对象
  getObject,      // 获取对象
  updateScene,    // 更新场景配置
  clearScene,     // 清空场景
  getObjectsByType // 按类型获取对象
} = useScene()
```

### useGameState Hook

游戏状态管理Hook，控制游戏的运行状态。

```typescript
const {
  isPlaying,      // 游戏是否运行中
  score,          // 当前分数
  level,          // 当前等级
  startGame,      // 开始游戏
  pauseGame,      // 暂停游戏
  resetGame,      // 重置游戏
  updateScore,    // 更新分数
  addScore,       // 增加分数
  toggleGameState // 切换游戏状态
} = useGameState()
```

### useAssets Hook

资源加载Hook，处理3D模型、纹理和音频的加载。

```typescript
const {
  loadingState,   // 加载状态
  loadModel,      // 加载GLTF/GLB模型
  loadFBXModel,   // 加载FBX模型
  loadOBJModel,   // 加载OBJ模型
  loadTexture,    // 加载纹理
  loadAudio,      // 加载音频
  preloadAssets   // 预加载多个资源
} = useAssets()
```

## 🎯 核心类型

### GameObject

```typescript
interface GameObject {
  id: string                              // 唯一标识
  name: string                            // 对象名称
  position: [number, number, number]      // 位置坐标
  rotation: [number, number, number]      // 旋转角度
  scale: [number, number, number]         // 缩放比例
  geometry: GeometryType                  // 几何体类型
  material: MaterialConfig                // 材质配置
  physics?: PhysicsConfig                 // 物理配置（可选）
}
```

### SceneConfig

```typescript
interface SceneConfig {
  camera: {
    position: [number, number, number]    // 相机位置
    fov: number                           // 视野角度
    near: number                          // 近裁剪面
    far: number                           // 远裁剪面
  }
  lighting: {
    ambient: { color: string; intensity: number }      // 环境光
    directional: {                                     // 方向光
      color: string
      intensity: number
      position: [number, number, number]
    }
  }
  background: string | null               // 背景颜色
}
```

## 🚀 开发指南

### 添加新的3D对象

1. 使用 `useScene` Hook 获取场景管理功能
2. 创建 `GameObject` 对象
3. 调用 `addObject` 方法添加到场景

```typescript
const { addObject } = useScene()

const newObject: GameObject = {
  id: 'my-object',
  name: '我的对象',
  position: [0, 0, 0],
  rotation: [0, 0, 0],
  scale: [1, 1, 1],
  geometry: 'box',
  material: {
    type: 'standard',
    color: '#ff6b35',
    roughness: 0.5,
    metalness: 0.3
  }
}

addObject(newObject)
```

### 自定义材质

支持三种材质类型：`basic`、`standard`、`physical`

```typescript
const material: MaterialConfig = {
  type: 'standard',
  color: '#ff6b35',
  metalness: 0.7,     // 金属度 (0-1)
  roughness: 0.3,     // 粗糙度 (0-1)
  texture: '/path/to/texture.jpg'  // 纹理贴图
}
```

### 加载3D模型

```typescript
const { loadModel } = useAssets()

const loadMyModel = async () => {
  try {
    const model = await loadModel('/models/my-model.gltf')
    // 处理加载的模型
  } catch (error) {
    console.error('模型加载失败:', error)
  }
}
```

## 🎨 自定义样式

项目使用Tailwind CSS进行样式管理，你可以：

1. 修改 `tailwind.config.js` 自定义主题
2. 在 `src/index.css` 中添加全局样式
3. 使用Tailwind的工具类进行快速样式开发

## 📱 响应式设计

脚手架采用桌面优先的设计策略，针对3D开发环境进行优化：

- 桌面端：完整功能体验
- 平板端：适配触摸操作
- 移动端：基本功能支持

## 🔧 配置选项

### Vite配置

在 `vite.config.ts` 中可以配置：

- 开发服务器端口
- 构建优化选项
- 路径别名
- 插件配置

### TypeScript配置

在 `tsconfig.json` 中可以配置：

- 编译选项
- 路径映射
- 类型检查规则

## 🤝 贡献指南

1. Fork 本仓库
2. 创建特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 打开 Pull Request

## 📄 许可证

本项目采用 MIT 许可证 - 查看 [LICENSE](LICENSE) 文件了解详情。

## 🙏 致谢

- [React](https://reactjs.org/) - 用户界面库
- [Three.js](https://threejs.org/) - 3D图形库
- [React Three Fiber](https://github.com/pmndrs/react-three-fiber) - React的Three.js渲染器
- [React Three Drei](https://github.com/pmndrs/drei) - React Three Fiber的有用助手
- [Zustand](https://github.com/pmndrs/zustand) - 状态管理库
- [Vite](https://vitejs.dev/) - 构建工具
- [Tailwind CSS](https://tailwindcss.com/) - CSS框架

## 📞 支持

如果你在使用过程中遇到问题，可以：

1. 查看[文档页面](http://localhost:5173/docs)
2. 在GitHub上提交Issue
3. 参与社区讨论

---

**开始你的3D游戏开发之旅吧！** 🚀