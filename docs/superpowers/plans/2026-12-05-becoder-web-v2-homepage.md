# BeCoder-Web 首页重构实施计划

> **执行者必读。** 逐项使用 superpowers:subagent-driven-development 或 superpowers:executing-plans，并用复选框记录已完成的步骤。执行方式由负责人选择。

**目标**　在官网准确呈现 BeCoder 2.3.0 的上手和竞赛流程，并让用户从首页找到 Windows 安装包、使用指南和源码。

**架构**　沿用 Astro 静态首页和现有区段组件。产品链接和截图信息分别集中维护，下载与导航沿用原生链接和控件，浏览器脚本负责获取最新安装资产和增强交互。

**技术栈**　Astro 5、TypeScript、CSS、Node.js 24、GitHub Actions、GitHub Pages。

**规格**　[BeCoder-Web 首页重构设计规格](../specs/2026-12-05-becoder-web-v2-homepage-design.md)。

## 全局约束

- 内容以稳定版 v2.3.0 及其文档为准。下载独立跟随 GitHub 最新稳定版。首页使用中文，安装说明为「64 位 Windows 10 及以上」，原生应用版（默认）与完全 Portable 版共用同一个 Setup。
- 产品操作由桌面应用完成。线上评测由第三方 OJ 执行，用户在官网登录并主动提交。CPH 显示本地样例结果，NoteBook 独立运行，Beacon 需要用户配置模型服务。
- 沿用现有域名、根路由、深色基调和 BeCoder 自有品牌。截图取自 2.3.0。保持每个中间提交可构建。所有官网发布操作安排在负责人完成最终浏览器验收之后。

## 文件职责

| 文件或目录 | 职责 |
| --- | --- |
| `AGENTS.md`、`SITE_ARCHITECTURE.md`、三份产品事实资料、`README.md` | 版本事实、页面结构、素材来源和维护说明 |
| `src/content/product.ts`、`src/content/navigation.ts` | 产品链接、页面元信息和导航项 |
| `src/content/screenshots.ts`、`public/screenshots/2.3.0/` | 版本截图及其尺寸、替代文本和响应式资源 |
| `src/pages/index.astro`、`src/components/` | 区段顺序、截图展示、CTA、导航与页尾 |
| `src/download/select-setup-asset.ts`、`tests/select-setup-asset.test.mjs` | 最新 Release 安装资产选择及单元测试 |
| `src/layouts/BaseLayout.astro`、`src/styles/global.css` | 页面元信息、下载增强与公共样式 |

## 审查重点

| 容易出错的情形 | 验证归属 |
| --- | --- |
| Release 第一个文件是其他 EXE，或者有多个匹配 Setup | 任务 2 检查唯一匹配、顺序无关和多项回退 |
| API 无响应、内容无效或浏览器禁用脚本 | 任务 2 检查超时、回退、普通链接及修饰键 |
| 截图来源同为 2.3.0，但题面、CPH 和评测对应不同题目 | 任务 1 核对题号与源码，任务 3 在预览中复查 |
| 从外部访问旧锚点，移动端导航折叠或脚本禁用 | 任务 5 检查历史锚点、键盘菜单、静态链接和可见焦点 |
| 窄屏把关键截图挤到不可读，或者减少动效后内容仍需滚动触发 | 任务 3 检查关键区域，任务 6 复查全部区段 |

## 任务 1 · 锁定产品事实与截图来源

**文件**　`AGENTS.md`、`SITE_ARCHITECTURE.md`、`BECODER_PHILOSOPHY.md`、`BeCoder_Project_Level_Feature_List.md`、`BeCoder_Code-OSS_comparison.md`、`README.md`。

- [ ] 从桌面端 `v2.3.0` 核对稳定版 README、使用指南、安装说明、OJ Connect 与 Beacon 文档。把网站资料里关于 AI／OJ、安装模式、扩展源和产品边界的旧口径更新为 2.3.0。可变参数引用上游文档，比较文档沿用有直接事实依据的 Code - OSS 对照。
- [ ] 将批准的六个区段、用户路径及证据入口写入 `SITE_ARCHITECTURE.md`。在 `README.md` 记录本轮截图的版本、原文件或捕获出处，以及题面、CPH、评测三张图的题号。
- [ ] 逐张检查官方中文 `get-problem.png`、`cph.png`、`run.png`、`notebook.png`、`beacon.png`。优先用已有题面图的洛谷 P1001，核对 CPH 是否是同一份源码，取得同题的真实评测图。涉及账号登录或实际提交时使用负责人提供的素材，或由负责人授权操作。缺图时先推进其余工作，等真实资产齐备再进行核心视觉验收。
- [ ] 审核五站描述、手动提交、两种安装模式、Beacon 的模型依赖和第三方许可入口。运行 `git diff --check`，通过后提交事实与来源更新。

## 任务 2 · 固定下载链接与 Release 回退

**文件**　新增 `src/download/select-setup-asset.ts`、`tests/select-setup-asset.test.mjs`。修改 `src/content/product.ts`、`src/components/DownloadLink.astro`、`src/layouts/BaseLayout.astro`。

**接口**　`selectSetupAsset(release: unknown): string | undefined`。保留 `DownloadLink` 的 `label`、`class`、`showWindowsMark` 及 `href=product.latestReleaseUrl`。新增的共享入口为 `product.releaseHistoryUrl`、`product.guideUrl`、`product.ojConnectGuideUrl`、`product.beaconGuideUrl`、`product.licenseUrl`、`product.thirdPartyLicensesUrl`。指南与许可按 v2.3.0 链接。

- [ ] 用 `node:test` 添加三组断言：`selects the only Windows x64 Setup` 检查其他 EXE 排第一仍返回正确安装包；`declines missing or ambiguous assets` 检查无匹配或两条匹配返回 `undefined`；`declines malformed release data` 检查空值、非数组资源列表、缺失 URL 和非 GitHub BeCoder-IDE HTTPS 发行下载 URL。
- [ ] 执行 `node --test tests/select-setup-asset.test.mjs`，确认新增测试先因实现缺失失败。
- [ ] 实现唯一匹配 `BeCoderSetup-x64-<主版本>.<次版本>.<补丁版本>.exe` 的选择器，并验证下载地址指向同名资产。普通点击在 4 秒超时内查 API，API 错误、超时、解析错误或无唯一匹配时进入 Release 页。同一按钮请求期间忽略重复普通点击，保留浏览器的修饰键及中键行为。
- [ ] 重跑测试与 `npm run build`，两者均须退出 0。用本地预览拦截 API 响应，分别验证直达同名资产、HTTP 错误、超时、重复资产和禁用 JavaScript 的落点。通过后提交下载改动。

## 任务 3 · 做出首屏和竞赛流程预览

**文件**　新增 `src/components/CompetitionWorkflow.astro`、`src/content/screenshots.ts`、`public/screenshots/2.3.0/` 的相关素材。修改 `Hero.astro`、`ScreenshotFrame.astro`、`src/pages/index.astro`、`src/layouts/BaseLayout.astro`、`src/styles/global.css`。

**接口**　截图配置导出 `screenshots.problem`、`.cph`、`.verdict`，各项记录相对资源路径、真实宽高、替代文本及可用 WebP 候选。截图组件接收既有图片参数，以及 `loading?: 'eager' | 'lazy'`，默认 `lazy`。

- [ ] 复用真实截图做首屏和竞赛段。首屏写明「为 C/C++ 学习与竞赛准备的编辑器」，接入「下载 Windows 版」和「查看使用指南」。让首图的 preload 与 picture 引用同一组资源，声明宽高并使用合适的响应式裁切。
- [ ] 在 `#experience` 展示同题的题面、CPH 和官网评测。明确「本地样例测试」和「线上评测」，链接到站点支持说明。把现有 `#experience` 交给新竞赛段。原工具链内容保留 `#runner`，原 `#focus` 的旧 AI 排除文案在这一步撤出首页并临时落到竞赛段。
- [ ] 运行 `npm run build` 和 `npm run dev -- --host 127.0.0.1`。在约 390 与 1440 CSS 像素宽度检查首屏下载 CTA、真实题面与源码的对应关系、三张图的题号、CPH／评测标签和截图可读性。确认首图优先加载、折下截图可按需加载。
- [ ] 提交可运行的核心预览。由负责人确认桌面与手机的首屏和竞赛段后，进入任务 4。

## 任务 4 · 完成其他区段与首页语义

**文件**　调整 `FeatureShowcase.astro` 承担首次运行，新增 `NoteBookShowcase.astro`、`BeaconShowcase.astro`。更新 `Closing.astro`、`OpenSource.astro`、`CodeOss.astro`、`Extensions.astro`、`Helpers.astro`、`Footer.astro`、`src/pages/index.astro`、`src/content/site.ts`、`src/content/screenshots.ts` 及相关样式与素材。

- [ ] 用随附示例与 BC 面板完成「第一次写 C/C++」，承接 `#why-becoder`、`#runner`、`#philosophy`。复用既有组件呈现 GCC、诊断、clangd 和 Runner 的职责。
- [ ] 在 `#notebook` 与 `#beacon` 分别展示真实截图，与首段竞赛动线保持独立。NoteBook 标明说明、程序、输入和输出；Beacon 标明模型服务配置，承接旧 `#focus`。
- [ ] 在 `#support` 接入统一下载及指南，说明系统要求和两种模式。在页尾聚合历史发行、源码、许可与第三方许可，保留 `#open-source`、`#code-oss`、`#extensions`、`#helpers`，将辅助工具及扩展介绍收拢。
- [ ] 由 `index.astro` 管理唯一的 `main` 及首页顺序。去掉已经无引用的旧对比区、能力排除区及相关样式。运行构建并检查一个 `main`、一个 `h1`、区段顺序、版本界面、主次 CTA 和折下截图，全部通过后提交。

## 任务 5 · 导航、兼容锚点和元信息

**文件**　`src/content/navigation.ts`、`src/content/product.ts`、`src/components/Navbar.astro`、`src/pages/index.astro`、`src/layouts/BaseLayout.astro`、`src/styles/global.css`。

- [ ] 桌面和手机使用同一组导航数据。「核心体验」指向 `#experience`，「学习工具」指向 `#notebook`，「使用指南」指向版本指南。「下载」复用通用按钮。小屏用原生 `details/summary` 折叠导航，键盘和禁用脚本时均能打开、关闭并访问链接。
- [ ] 统一首页标题、描述与 Open Graph。核对 `https://ide.becoder.tech/` canonical、favicon、robots、sitemap 和站点验证配置。
- [ ] 运行构建，检查导航内部 fragment 均唯一命中，旧 `#product`、`#why-becoder`、`#philosophy`、`#experience`、`#runner`、`#focus`、`#extensions`、`#helpers`、`#code-oss`、`#open-source`、`#support` 均可直接打开，且标题露在固定导航下方。用手机宽度测试 Tab、Enter、焦点和禁用脚本的菜单。通过后提交。

## 任务 6 · 验收、发布与复核

**文件**　沿用 `.github/workflows/deploy.yml`，按发现修正本次改动的文件。

- [ ] 在干净依赖环境执行 `npm ci`、`node --test tests/select-setup-asset.test.mjs`、`npm run build`。确认生成 `dist/index.html`，所有本地资源和静态锚点有效。核对实际外链与最新稳定版 API 返回的安装资产。
- [ ] 用 `npm run preview -- --host 127.0.0.1` 检查 390、768、1024、1440 CSS 像素视口。检查各区段、滚动、长标题、图片、CTA 和控制台。用键盘走完整导航和下载路径，再切换减少动效确认内容直接可用。
- [ ] 复查正常下载、错误、超时和禁用脚本路径。记录测试结果，提交本次修正。在主分支发布前，将最终站点交负责人验收。
- [ ] 获得发布授权后，按现有 GitHub Pages 工作流交付。确认部署成功，并在线检查首页、canonical、图片、使用指南、GitHub 和安装包入口。
