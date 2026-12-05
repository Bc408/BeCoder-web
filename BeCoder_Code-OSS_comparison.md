# BeCoder 2.3.0 与 Code - OSS 的关系

BeCoder 在 Code - OSS 编辑器和 Workbench 的基础上，维护独立的 Windows C/C++ 学习与竞赛工作流。两者的关系以 [2.3.0 项目说明](https://github.com/Bc408/BeCoder-IDE/blob/v2.3.0/README.md) 和 [产品配置](https://github.com/Bc408/BeCoder-IDE/blob/v2.3.0/product.json) 为准。扩展 API 兼容字段为 `1.140.0`，BeCoder 自身版本为 `2.3.0`。

| 层面 | BeCoder 2.3.0 的产品选择 |
| --- | --- |
| 编辑器基础 | 继承编辑器、Workbench、编辑命令和扩展基础设施。应用界面、默认值和软件发行由 BeCoder 维护。应用数据与系统 Visual Studio Code 分开。 |
| 本地工具链 | 随包提供 GCC 和 clangd，加入 GCC 编辑器错误诊断、独立 Runner 和一组共享的个人编译设置。 |
| 竞赛与学习 | OJ Connect、CPH、NoteBook 和可选的 Beacon 围绕做题与学习设计。OJ 接入范围由 BeCoder 文档说明，实际线上结果来自对应平台。 |
| 扩展来源 | 产品配置 Open VSX，同时支持本地 VSIX。 |
| 能力范围 | 保留原生终端及普通扩展能力。通用 MCP、Debug／GDB、源码管理图形界面和远程开发不属于当前 BeCoder 的产品范围。 |
| 品牌与许可 | BeCoder 由项目独立维护。主产品许可为 GPL-3.0-or-later，继承组件与其他第三方内容保留各自的许可。 |

[Code - OSS 上游仓库](https://github.com/microsoft/vscode) · [BeCoder 产品方向](https://github.com/Bc408/BeCoder-IDE/blob/v2.3.0/VISION.md) · [许可索引](https://github.com/Bc408/BeCoder-IDE/blob/v2.3.0/licenses/README.md)
