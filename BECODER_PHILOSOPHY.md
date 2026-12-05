# BeCoder 产品理念

适用基线为 BeCoder 2.3.0。当前产品方向见 [BeCoder VISION](https://github.com/Bc408/BeCoder-IDE/blob/v2.3.0/VISION.md)。

## 开箱即用

在 Windows 上安装后即可编写和运行 C/C++。编译器、语言服务和本地运行环境随产品提供，初学者可以从随附的示例开始。

## 围绕同一份源码

BeCoder 连接看题、写代码、显式关联样例、本地运行、主动交题和查看评测。获取题目和导入样例可以复用已有源码，已有内容及未保存的修改得到保留。

## 清楚划分工具职责

clangd 提供代码智能，GCC 负责编译与编辑器错误诊断，Runner 管理用户发起的编译、运行和输入输出。CPH 展示本地样例结果，OJ Connect 展示第三方评测反馈。登录在对应 OJ 官网完成，提交由用户主动触发。原生终端沿用用户的系统环境。

## 让学习材料可独立使用

BeCoder NoteBook 将思路、程序、输入与输出保存在独立学习文档里。Beacon 是可选的学习助手，使用用户配置的模型服务讨论题目与代码。本地编辑、编译、样例测试和 NoteBook 可以独立使用。

## 尊重用户的文件与选择

源码、题解与笔记属于用户。安装私有数据、源码工作区、NoteBook 和可选的 Beacon 工作区有明确的存储边界。原生应用版与完全 Portable 版满足不同的安装需求。详见 [2.3.0 使用指南](https://github.com/Bc408/BeCoder-IDE/blob/v2.3.0/docs/getting-started.md)。
