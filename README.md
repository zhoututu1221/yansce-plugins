# 言戏 · 扩展插件

在言戏顶栏打开「扩展插件」，按需安装 AI 服务商或分镜功能。安装服务商后，到「AI 模型」选择模型并配置自己的连接。停用插件不删除已有服务连接和历史任务。使用社区服务商前请核对服务地址。

## 开发一个分镜工具

复制 [示例目录](templates/selected-shots) 并修改 `manifest.json`。用桌面端「本地导入 → 导入插件目录」选择副本，在剧集的分镜表中点击新命令。多个命令收在「扩展插件」菜单里。[分镜统计](official/shot-statistics) 是一个只读例子。

插件使用 `manifestVersion: 1`，必须有唯一 id、名称、作者、版本、简介、分类、标签和 contributes。插件标识由 1 到 64 位小写英文字母、数字、短横线、下划线和点组成，以小写字母或数字开头。可用 `minAppVersion` 和 `changelog` 声明最低客户端版本和更新说明。

### 功能插件 SDK v1

[类型声明](templates/yansce.d.ts) 描述了完整输入和输出。每个 `contributes.commands` 项声明 id、title、entry 和 permissions。一个插件最多 12 个命令。入口为一个 UTF-8 JavaScript 文件，定义同步函数 `run(context)`，不使用 import、export、异步调用或第三方依赖。需要类型提示时，在开发目录中保留示例的相对路径，或自行调整类型引用。

| 权限 | 可用内容 |
| --- | --- |
| `shots:read` | 当前剧集按顺序排列的分镜，含选中、锁定、已采用素材状态和提示词 |
| `skills:read` | 用户本次手动勾选的已启用 Skill 的标识、名称、指令和文本资料 |
| `shots:edit` | 与 `shots:read` 同时声明，可返回图片或视频提示词修改建议 |

没有声明的字段不会出现在输入中。命令在独立 QuickJS 实例里计算，没有网络、宿主文件、DOM、模型凭据或 Tauri 调用接口。单入口最多 128 KB，运行时堆 16 MB，解释器执行预算 750 毫秒，外层 Worker 超时 5 秒。当前接口不开放原生程序、视频编解码或后台任务。

返回对象至少包含 text、rows、changes 之一，最多 100 行或 100 项修改，每个字段仅能修改一次。宿主按纯文本展示结果，写入时再次检查镜头所属范围、保护状态和版本。只有用户在预览后确认才能写入。

```js
function run({ shots }) {
  const first = shots.find(shot => shot.selected && !shot.locked);
  if (!first) return { text: '请选中一个未保护的镜头。' };
  return {
    changes: [{
      shotId: first.id, field: 'videoPrompt',
      value: first.description + '。镜头缓慢向前推进。',
    }],
  };
}
```

### AI 服务商

参考 [OpenAI 预设](official/provider-openai)。分类为 `provider`，使用 `contributes.providerPresets` 指向 JSON 预设文件。每一项有 id、platform、platformName、name、config 和帮助信息等。使用主程序支持的调用协议和请求模板，预设标识全市场唯一。服务商配置中只填公开接口地址，不包含令牌。第三方服务接入真实使用前，应通过用户自行配置和验证。

## 提交社区作品

1. Fork 本仓库，将作品放在 `community/<标识>/`，每个目录只放一个作品。请使用唯一且稳定的标识，后续更新保持原路径并递增版本。
2. 只提交你有权公开的文件。请勿提交密钥、个人数据、打包产物或第三方私有素材。只接受 UTF-8 文本文件，单包最多 64 个文件、合计 2 MB。文件名使用字母、数字、下划线和短横线。
3. 使用 Node.js 24.12 或以上的 24.x 版本，在仓库根目录运行以下命令。

```sh
npm install --ignore-scripts
npm run build
npm test
```

4. 一并提交自己的目录和生成的 `catalog.json`，向 main 发起 PR。描述使用场景、输入输出、权限和测试步骤。校验包含目录结构、标识冲突、版本、文件摘要与索引一致性，不会执行投稿代码。
5. 维护者复核来源、权限、更新者身份和内容后合并。自动校验通过不会自动上架。合并后客户端刷新市场可见，镜像可能有缓存延迟。

## 分发规则

客户端从 GitHub main 分支读取索引，按需下载文件，也可切换 jsDelivr 镜像。每个文件按 UTF-8 文本去除 BOM、将 CRLF 转成 LF 后计算 SHA-256。下载时会核对每个文件与索引声明，失败时保留已安装版本。摘要用于检查完整性，仓库及所选下载源仍是信任边界。

官方或社区身份由所在目录决定。社区作者不得修改 `official/`、校验脚本、工作流或他人的投稿。市场版本使用 `主版本.次版本.修订号`。旧版客户端不认识的新能力请通过最低客户端版本声明。安装更新需用户主动确认，客户端保留一个历史版本供回退。
