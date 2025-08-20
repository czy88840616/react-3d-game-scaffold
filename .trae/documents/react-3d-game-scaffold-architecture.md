# React + 3D 游戏开发脚手架技术架构文档

## 1. 架构设计

```mermaid
graph TD
  A[开发者终端] --> B[React Frontend Application]
  B --> C[React Three Fiber]
  C --> D[Three.js Engine]
  B --> E[Zustand State Management]
  B --> F[React Router]
  B --> G[Vite Build Tool]
  
  subgraph "前端层"
    B
    E
    F
  end
  
  subgraph "3D渲染层"
    C
    D
  end
  
  subgraph "构建工具层"
    G
  end
  
  subgraph "外部资源"
    H[3D模型文件]
    I[纹理资源]
    J[音频文件]
  end
  
  B --> H
  B --> I
  B --> J
```

## 2. 技术描述

- **前端框架**：React@18 + TypeScript@5 + Vite@5
- **3D引擎**：Three.js@0.158 + React Three Fiber@8 + React Three Drei@9
- **状态管理**：Zustand@4 + Immer@10
- **路由管理**：React Router@6
- **样式方案**：Tailwind CSS@3 + Styled Components@6
- **开发工具**：ESLint + Prettier + Husky + Lint-staged
- **构建优化**：Vite + Rollup + Terser

## 3. 路由定义

| 路由 | 用途 |
|------|------|
| / | 主页，展示脚手架介绍和快速开始指南 |
| /playground | 3D场景编辑器，实时预览和调试3D场景 |
| /examples | 示例游戏展示，包含不同类型的3D游戏模板 |
| /docs | 文档页面，API文档和开发指南 |
| /tools | 开发工具集合，性能监控和调试面板 |

## 4. API定义

### 4.1 核心类型定义

```typescript
// 3D场景配置
interface SceneConfig {
  camera: {
    position: [number, number, number];
    fov: number;
    near: number;
    far: number;
  };
  lighting: {
    ambient: { color: string; intensity: number };
    directional: { color: string; intensity: number; position: [number, number, number] };
  };
  background: string | null;
}

// 游戏对象
interface GameObject {
  id: string;
  name: string;
  position: [number, number, number];
  rotation: [number, number, number];
  scale: [number, number, number];
  geometry: GeometryType;
  material: MaterialConfig;
  physics?: PhysicsConfig;
}

// 材质配置
interface MaterialConfig {
  type: 'basic' | 'standard' | 'physical';
  color: string;
  metalness?: number;
  roughness?: number;
  texture?: string;
}

// 物理配置
interface PhysicsConfig {
  type: 'static' | 'dynamic' | 'kinematic';
  mass: number;
  friction: number;
  restitution: number;
}

// 游戏状态
interface GameState {
  isPlaying: boolean;
  score: number;
  level: number;
  objects: GameObject[];
  scene: SceneConfig;
}
```

### 4.2 核心Hooks API

```typescript
// 场景管理Hook
const useScene = () => {
  const addObject: (object: GameObject) => void;
  const removeObject: (id: string) => void;
  const updateObject: (id: string, updates: Partial<GameObject>) => void;
  const getObject: (id: string) => GameObject | undefined;
};

// 游戏状态Hook
const useGameState = () => {
  const state: GameState;
  const startGame: () => void;
  const pauseGame: () => void;
  const resetGame: () => void;
  const updateScore: (score: number) => void;
};

// 资源加载Hook
const useAssets = () => {
  const loadModel: (url: string) => Promise<THREE.Group>;
  const loadTexture: (url: string) => Promise<THREE.Texture>;
  const loadAudio: (url: string) => Promise<HTMLAudioElement>;
  const preloadAssets: (urls: string[]) => Promise<void>;
};
```

## 5. 服务架构图

```mermaid
graph TD
  A[React组件层] --> B[Hooks层]
  B --> C[状态管理层]
  B --> D[3D渲染层]
  C --> E[Zustand Store]
  D --> F[React Three Fiber]
  F --> G[Three.js核心]
  
  subgraph "应用层"
    A
    B
  end
  
  subgraph "业务逻辑层"
    C
    E
  end
  
  subgraph "渲染引擎层"
    D
    F
    G
  end
```

## 6. 脚手架配置

### 6.1 项目模板结构

```
react-3d-game-scaffold/
├── public/
│   ├── models/          # 3D模型文件
│   ├── textures/        # 纹理贴图
│   └── sounds/          # 音频文件
├── src/
│   ├── components/      # React组件
│   │   ├── Scene/       # 3D场景组件
│   │   ├── UI/          # 用户界面组件
│   │   └── Game/        # 游戏逻辑组件
│   ├── hooks/           # 自定义Hooks
│   ├── utils/           # 工具函数
│   ├── types/           # TypeScript类型定义
│   └── App.tsx          # 主应用组件
├── package.json         # 项目依赖配置
├── vite.config.ts       # Vite构建配置
├── tsconfig.json        # TypeScript配置
└── README.md            # 项目说明文档
```

### 6.2 核心配置文件

**package.json 依赖配置**
```json
{
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "three": "^0.158.0",
    "@react-three/fiber": "^8.15.0",
    "@react-three/drei": "^9.88.0",
    "zustand": "^4.4.0",
    "react-router-dom": "^6.17.0"
  },
  "devDependencies": {
    "@types/react": "^18.2.0",
    "@types/react-dom": "^18.2.0",
    "@types/three": "^0.158.0",
    "typescript": "^5.2.0",
    "vite": "^5.0.0",
    "@vitejs/plugin-react": "^4.1.0"
  }
}
```

**vite.config.ts 构建配置**
```typescript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  optimizeDeps: {
    include: ['three', '@react-three/fiber', '@react-three/drei']
  },
  server: {
    port: 3000,
    open: true
  },
  build: {
    outDir: 'dist',
    sourcemap: true,
    rollupOptions: {
      output: {
        manualChunks: {
          'three': ['three'],
          'react-three': ['@react-three/fiber', '@react-three/drei']
        }
      }
    }
  }
})
```