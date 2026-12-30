# 安全与隐私反馈

[English](SECURITY.md) · **简体中文**

当前维护版本为 V1.4。下载时核对 Release 附件名称和 SHA-256。审阅项目内的脚本与钩子后再决定是否信任。配置只描述工作方式。运行权限、外发、收费和发布均需按实际环境确认。

## 私下报告

若 GitHub 的 Security 页面提供 Report a vulnerability，请使用该私密入口。若入口未启用，请通过有权限的维护者私密渠道联系。找不到私密渠道时，只询问如何联系并等待回复。不要在公开 Issue、PR、截图或评论中披露问题细节。

提交版本、平台、最小虚构样例、复现过程、实际与预期结果。去掉用户目录、合同原件、令牌、账户标识和未公开游戏资料。意外暴露凭据时，先在对应服务撤销或轮换，再清理副本。

## 本机资料

- 新游戏默认建议私有。`PROJECT.md`、`Docs/` 和 `brief/` 可受版本控制。使用证据代号与摘要。
- 工作室 `Config/tools.json`、`Config/workflows.local.json`、`Production/`、`Dashboard/` 和素材库视作本机数据。调试日志、缓存、样件和绑定文件不随模板发布。
- 需要对外说明数量时，使用工作室 `python -B Tools/art_studio.py summary` 生成汇总，复核后再决定是否分享。汇总也可能反映业务规模。

本机初始化记录 .studio-local/ 与 Config/first-run.local.json 仅供本机使用。不要分享详细路径输出。
