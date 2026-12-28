[![星桥 Starbridge · 选哪张牌？下一件出什么？](cover.png)](https://yh5529.github.io/Starbridge/)

<p align="center"><strong><a href="https://yh5529.github.io/Starbridge/">中文介绍与下载</a>　 · 　<a href="https://yh5529.github.io/Starbridge/#guide">使用指南</a>　 · 　<a href="https://yh5529.github.io/Starbridge/feedback/">玩家反馈</a>　 · 　<a href="https://github.com/yh5529/Starbridge/releases">更新日志</a></strong></p>

## 下载星桥

适用于 **NA 简中客户端 · 海克斯大乱斗**。Windows v0.1.10 · [macOS v0.1.10](https://github.com/yh5529/Starbridge/releases/tag/v0.1.10-macos)（macOS 12.3 及以上）。选择系统即可下载，无需登录。

| 系统 | 安装包 | 怎么用 |
| --- | --- | --- |
| Windows 11 x64 · 推荐 | [一键安装 EXE ↓](https://github.com/yh5529/Starbridge/releases/latest/download/Starbridge-windows-x64-setup.exe) | 双击安装，自动创建桌面和开始菜单快捷方式 |
| Windows 11 x64 · 免安装 | [下载 ZIP ↓](https://github.com/yh5529/Starbridge/releases/latest/download/Starbridge-windows-x64-portable.zip) | 完整解压，运行 `Starbridge-Portable.exe` |
| Mac · M 系列 | [下载 Apple Silicon DMG ↓](https://github.com/yh5529/Starbridge/releases/download/v0.1.10-macos/Starbridge-aarch64-apple-darwin.dmg) | 将星桥拖到「应用程序」 |
| Mac · Intel | [下载 Intel DMG ↓](https://github.com/yh5529/Starbridge/releases/download/v0.1.10-macos/Starbridge-x86_64-apple-darwin.dmg) | 在「关于本机」里确认处理器型号 |

[全部版本](https://github.com/yh5529/Starbridge/releases) · [Windows 校验清单](https://github.com/yh5529/Starbridge/releases/latest/download/SHA256SUMS.txt) · [Mac v0.1.10 校验清单](https://github.com/yh5529/Starbridge/releases/download/v0.1.10-macos/SHA256SUMS.txt)

> Windows 可能提示“未知发布者”，无需安装测试证书。Mac 版使用临时签名，未经 Apple 公证。请核实下载来源，手动升级前先退出星桥。GitHub 自动生成的 Source code 压缩包只有介绍页和文档，请使用上面的安装包。

### Windows 安装与维护

- 首次启动会检查游戏路径、客户端连接、WebView2 和中文 OCR。点牌预估默认关闭，可在引导中开启。
- Windows v0.1.7 起，星桥会在对局外提醒全屏玩家。可以在引导或设置里选择「一键切换无边框」，确认后先备份再修改，下次进游戏生效。
- 免安装版切换到安装版前，先从托盘退出旧版，无需先卸载。安装版会将识别到的旧版快捷方式指向新版，旧文件可自行选择保留或移到回收站。
- 安装版和免安装版都会在空闲时检查更新。确认后自动下载、验签、安装并重启，保留已保存的设置和密钥。无需手动下载 `.sig` 文件。
- 打开「设置 → 版本与数据」可以检查更新、重看引导、管理缓存和密钥，或卸载星桥。安装版也可从 Windows「已安装的应用」卸载，免安装版可退出后运行 `Uninstall-Portable.exe`。
- 卸载时选「否」保留数据。选「是」会清除两版共享的设置、导入攻略、缓存、日志及凭据管理器中的星桥密钥。

## 开一局试试

游戏里还是英文或繁体？[美服 LOL 改成简体中文 · Windows 与 Mac 图解](https://yh5529.github.io/Starbridge/lol-zh-cn/)

1. **进入游戏前**　启动星桥，等底部显示 NA 数据版本。Mac 需要允许录屏并重启星桥，Windows 需要 WebView2 和简体中文 OCR 组件。
2. **选牌时**　共同推荐只看一次，每张牌下方分别看收益和装备联动。可以手动记录，也可以在设置里开启「按点牌预估出装」。Mac 点牌预估需要辅助功能权限。
3. **选完牌后**　星桥会根据英雄、强化和装备更新流派。出装条自动出现并收起，鼠标可以穿透。Windows 可在「核心出装」开启免费的智能出装，自动匹配或手动锁定流派。

| 快捷操作 | Windows | Mac |
| --- | --- | --- |
| 显示或隐藏 | Alt + X | Option + X |
| 切换鼠标穿透 | Alt + Z | Option + Z |
| 查看搭配 | Ctrl + Shift + X | Option + Shift + S |

**攻略与额度**　图鉴、识别和 Windows 智能出装无需密钥。T0/T1 评级和攻略路线需要自行导入攻略或配置[个人密钥（图解教程）](https://yh5529.github.io/Starbridge/aramgg/)。有密钥时进入海克斯对局，若缺少同补丁攻略，可能自动查询并消耗 2 点。重抽、点牌和买卖装备不会额外扣点。

**玩家反馈**　[报告问题或提建议](https://yh5529.github.io/Starbridge/feedback/)。反馈通过 Google 表单发给星桥开发者，无需登录或填写邮箱，其他玩家看不到你的回复。请勿提交账号、密钥、联系方式或原始日志。

**隐私**　识别和推荐在本地完成，不代替玩家操作游戏。点牌预估默认关闭，可手动纠正，不保存点击坐标。请勿公开账号、密钥、日志或个人缓存。

---

星桥是独立项目，与 Riot Games 无关联，也未获其背书。
