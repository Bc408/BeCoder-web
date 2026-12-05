# BeCoder 2.3.0 项目级功能清单

本文是官网的产品事实摘要。已发布能力以 [v2.3.0 Release](https://github.com/Bc408/BeCoder-IDE/releases/tag/v2.3.0) 和 [同版本使用说明](https://github.com/Bc408/BeCoder-IDE/blob/v2.3.0/README.md) 为准。

| 区域 | 已发布能力与边界 |
| --- | --- |
| 安装 | 面向 64 位 Windows 10 及以上。一个 Setup 提供默认的原生应用版与完全 Portable 版，两种模式启动安装器时均申请管理员权限。原生版提供开始菜单和卸载入口，Portable 版支持多份独立副本和整体携带。覆盖安装和数据备份参照发行说明。 |
| 本地 C/C++ | 内置 GCC 16.2.0 和 clangd，默认 C17／C++20。提供当前程序的补全、悬停、签名、符号与头文件导航、格式化及 GCC 错误诊断。 |
| Runner | Run 与 Run With Input，独立 BC 面板显示编译、输入、输出和运行结果。同目录的 `input` 文件可作为输入。原生终端可使用系统环境执行外部命令。 |
| 题面与提交 | OJ Connect 接入洛谷、AtCoder、Codeforces、牛客 ACM 和蓝桥公开练习。获取题面可关联源码，用户在相应官网登录并主动交题，在应用中查看本次线上评测。各站的登录、题型、编译器和提交范围见 OJ Connect 说明。 |
| CPH | 用户显式导入或编辑样例并关联源码，在本地批量运行、对比预期与实际输出。更多可导入题源与 OJ Connect 提交范围分别维护。 |
| NoteBook | 独立笔记，支持说明、C/C++ 程序块、测试输入和实际输出，支持与源码关联。 |
| Beacon | 可选的算法学习助手，用户自行配置模型服务。支持讲题、分析代码、流式对话与受控上下文。具体能力和服务限制见 Beacon 说明。 |
| 其他 | 主页与内置浏览器、题面翻译、离线 PDF、Markdown／Mermaid、CodeSnap。简体中文与英文界面。扩展在线来源为 Open VSX，支持本地 VSIX。 |

官网发布范围不包含通用 Agent／MCP、Debug／GDB、Git 图形界面、远程开发、云编译或自营 OJ。尚在研发的 Beacon 能力按上游实现状态记录。

[使用指南](https://github.com/Bc408/BeCoder-IDE/blob/v2.3.0/docs/getting-started.md) · [发行与安装](https://github.com/Bc408/BeCoder-IDE/blob/v2.3.0/docs/distribution.md) · [OJ Connect 说明](https://github.com/Bc408/BeCoder-IDE/blob/v2.3.0/extensions/becoder.oj-connect/README.md) · [Beacon 说明](https://github.com/Bc408/BeCoder-IDE/blob/v2.3.0/extensions/becoder.beacon/README.md)
