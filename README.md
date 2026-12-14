# 禅意生活 · Zen Life

一款治愈系禅意山居经营小游戏：工笔青绿山水之间，一方庭院通往禅房、池塘、灶房、园圃。
坐禅读诗、养鲤喂鱼、下厨做饭、种花种草——实时陪伴，离线生长，每次打开都是继续。

![禅意生活](public/art/main.png)

## 运行形态

- **Windows**：便携 exe，双击即玩、离线可玩；存档在 exe 同目录 `save/`，拷走文件夹即带走进度
- **macOS**：dmg（Apple Silicon / Intel 双架构），由 GitHub Actions 云端构建并发布到 Releases
- 开发期也可 `npm run dev` 在浏览器调试（存档回退 localStorage）

## 玩法一览

| 场景 | 玩法 |
| --- | --- |
| 山水主场景 | 昼夜随真实时钟（拂晓/白昼/黄昏/夜 + 时辰），萤火花瓣氛围粒子，合成环境音（风/水/鸟鸣） |
| 禅房 | 坐禅呼吸动画（每满 1 分钟禅意 +1）；研读解锁 40 首公共版权诗词经典（原文+注释+赏析）；填句轻问答一次性奖励 |
| 园圃 | 六畦种植：菊/莲/竹/桂/牡丹/兰，播种→发芽→成熟→开花真实时间生长，浇水加速 30%，收获食材与禅意 |
| 池塘 | 锦鲤四品种（红白/山吹/昭和/浅黄），喂食加饱食与成长，饱食足则随时间长大，鱼苗→壮鱼 |
| 灶房 | 六道食方（菊花茶/莲子粥/竹叶饭/桂花糕/兰草汤/牡丹宴），收获新食材自动解锁新食方，下厨得禅意 |
| 山居图鉴 | 花草 / 菜肴 / 锦鲤收藏进度 |
| 山居日志 | 每次游玩退出自动记一笔：时长、坐禅、收获、下厨、喂鱼、得诗 |
| 离线结算 | 启动时补算离开期间（上限 8 小时）的植物/锦鲤生长与离线禅意 |

禅意值经济：山间小铺购种子/鱼食/米，园圃开垦新畦，池塘请新鲤，禅房研读诗卷。

## 开发

```bash
npm install
npm run dev          # 浏览器调试
npm run electron:dev # 构建并以 Electron 运行
npm run dist:win     # 打包 Windows 便携 exe（release/）
npm run dist:mac     # 打包 macOS dmg（需在 macOS 上执行）
```

技术栈：Vue 3 + Vite + Electron（主进程/preload 隔离，渲染进程无 Node 权限），原生 CSS 宣纸墨色视觉。

## 存档

- Windows 便携版：`<exe 所在目录>/save/zen-save.json`
- macOS：`~/Library/Application Support/zen-life/zen-save.json`
- 浏览器调试：localStorage `zen-life-save`
- 状态变更 debounce 2s 自动落盘，退出前同步落盘 + 会话日志入账

## 发布

推送 `v*` tag 触发 `.github/workflows/release.yml`：Windows / macOS 云端构建并上传安装包到 GitHub Releases。

## 开发里程碑

- [x] M1 Electron 壳 + 便携存档桥 + 状态 store 骨架
- [x] M2 工笔青绿山水美术套图 + 主场景导航 + 昼夜氛围 + 环境音
- [x] M3 园圃种植 + 禅意值经济/商店 + 离线结算框架
- [x] M4 禅房坐禅 + 禅居诗集收藏 + 填句轻问答
- [x] M5 池塘养鱼 + 灶房做饭 + 山居图鉴
- [x] M6 游玩日志 + 离线结算弹窗 + 双平台打包 + CI Release

静观万物皆自得。