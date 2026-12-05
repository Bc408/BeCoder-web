# BeCoder-Web 首页结构

官网以中文静态首页介绍桌面应用。视觉依据 [DESIGN.md](DESIGN.md)，工程规则见 [AGENTS.md](AGENTS.md)，本轮详细设计见 [2.3.0 首页设计规格](docs/superpowers/specs/2026-12-05-becoder-web-v2-homepage-design.md)。

## 区段与阅读路径

| 区段 | 用户能了解或完成的事 |
| --- | --- |
| 首屏 | 了解 BeCoder 是面向 Windows 的 C/C++ 学习与竞赛编辑器，找到 Windows 下载和使用指南。主图展示真实题面和源码。 |
| 第一次写 C/C++ | 从随附示例打开源码、运行和查看 BC 面板输出，了解 GCC、clangd、编辑器诊断与 Runner 的分工。 |
| 在同一份源码上做完一道题 | 用同一道题演示获取题面、编辑、显式导入样例、CPH 本地对比、主动提交与线上评测。 |
| BeCoder NoteBook | 查看思路、C/C++ 程序块、输入和输出保存在同一份独立笔记中的场景。 |
| Beacon | 查看围绕用户当前实践讲题或分析代码的场景，了解模型服务配置要求。 |
| 下载、文档与开源 | 查看平台、两种安装模式、扩展来源、Code - OSS 关系、软件发行和许可入口。 |

## 导航与截图

首页维持根路由和已有深链接，导航提供核心体验、学习工具、使用指南与下载。移动端可以操作同一组导航，并纵向阅读流程。首屏图片优先加载，其余使用响应式尺寸、替代文本和延迟加载。图片来自实际版本的应用，裁切保持界面原样。

## 产品与发布入口

- [BeCoder 2.3.0 README](https://github.com/Bc408/BeCoder-IDE/blob/v2.3.0/README.md)
- [使用指南](https://github.com/Bc408/BeCoder-IDE/blob/v2.3.0/docs/getting-started.md)
- [OJ Connect 支持范围](https://github.com/Bc408/BeCoder-IDE/blob/v2.3.0/extensions/becoder.oj-connect/README.md)
- [最新版下载](https://github.com/Bc408/BeCoder-IDE/releases/latest)
- [BeCoder 源码](https://github.com/Bc408/BeCoder-IDE) · [第三方许可索引](https://github.com/Bc408/BeCoder-IDE/blob/v2.3.0/licenses/README.md)
