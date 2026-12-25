<p align="center">
  <img src="icon.svg" width="80" height="80" alt="Scholar Atlas icon">
</p>

# Scholar Atlas · 学术画像

[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![DSH](https://img.shields.io/badge/DSH-%3E%3D0.2.2--rc.1-0f6b67)](package.json)

一个 DeepSeek Harness 插件：在左侧栏加入 **学术画像** 入口，把教育经历、任职、研究成果、引用指标与荣誉项目汇聚成一张可交互的学术档案，并支持**一键生成中文或英文简历（DOCX）**。

## 功能

- **左侧栏入口 + 完整主面板**：不依赖 iframe 或外部服务，界面跟随 DSH 明暗主题与语言。
- **总览**：总引用量、发表成果、h 指数、i10 指数、年度引用趋势、年度产出、高被引成果、研究方向、来源分布。
- **个人履历**：基本信息、教育经历、学术任职；中英文字段分开填写，缺失英文时自动回退。
- **研究成果**：搜索、排序、增删改、DOI 链接、来源标签与引用数。
- **荣誉与项目**：荣誉奖励、科研项目、学术服务。
- **数据接入**
  - **ORCID + OpenAlex**：公共 ORCID 记录同步教育、任职、成果；OpenAlex 补全引用量、h 指数、i10 与年度趋势。无需 API Key。
  - **Web of Science**：Clarivate Starter API 检索（需自备 API Key，仅随当次请求发送，不写入磁盘），缺失的引用数会尝试按 DOI 用 OpenAlex 补全。
  - **ResearchGate**：官方没有公开 API；保存主页链接，并通过导入其导出的 BibTeX/RIS 或手动添加成果来合并。
  - **文件导入**：BibTeX、RIS、WoS 纯文本、CSV/TSV；自动识别、解析预览、按 DOI/标题去重合并。
  - **JSON 备份**：整份画像导出/导入，另有明确标注虚构的示例画像。
- **简历工坊**：A4 实时预览，一键导出**中文或英文 DOCX**；同时支持 HTML 下载与打印/另存 PDF。可设置是否包含引用指标、代表性成果数量或全部成果。

## 安装

> 需要 DSH **0.2.2-rc.1** 或更高的 0.2.x 版本。插件没有 npm 运行时依赖。

### 方式一：从 DSH 插件市场索引安装（推荐）

在 DSH 中打开 **Plugins → Discover → Add index source**，添加本仓库的市场索引：

```text
https://raw.githubusercontent.com/xiaoqiqizi0309/dsh-scholar-atlas/main/market/index.json
```

或使用 jsDelivr 镜像：

```text
https://cdn.jsdelivr.net/gh/xiaoqiqizi0309/dsh-scholar-atlas@main/market/index.json
```

然后搜索 **Scholar Atlas / 学术画像**，点击安装即可。安装源为 GitHub 仓库，因此需要目标电脑已安装 Git。

> 说明：DSH 默认的中央 Discover 索引（Awesome DSH Plugin）对“市场内一键安装”的入口通常要求插件已发布到 npm。本仓库没有发布 npm，而是提供了自己的格式 1 索引源；添加到 Discover 后同样可以在插件市场里搜索和安装。若以后要进入默认中央索引，步骤见 [docs/PUBLISHING.md](docs/PUBLISHING.md)。

### 方式二：从 GitHub Release 安装包安装（无需 Git）

从 [Releases](https://github.com/xiaoqiqizi0309/dsh-scholar-atlas/releases) 下载 `dsh-scholar-atlas-1.0.0.tgz`，然后在 DSH 的 **Plugins → Add plugin** 中填入该文件的 URL：

```text
https://github.com/xiaoqiqizi0309/dsh-scholar-atlas/releases/download/v1.0.0/dsh-scholar-atlas-1.0.0.tgz
```

命令行（`dsh web` 等 profile）等价写法：

```sh
dsh plugin --profile <your-profile> add https://github.com/xiaoqiqizi0309/dsh-scholar-atlas/releases/download/v1.0.0/dsh-scholar-atlas-1.0.0.tgz
```

> DSH Desktop 的 `desktop` profile 由应用自己管理，不能通过命令行 `--profile desktop` 安装；请在桌面应用的插件页面操作。

### 方式三：从 GitHub 源码安装

```sh
dsh plugin --profile <your-profile> add github:xiaoqiqizi0309/dsh-scholar-atlas
```

## 使用

1. 点击左侧栏的 **学术画像**；首次使用会看到引导页。
2. 选择一种开始方式：
   - **连接 ORCID**：输入 ORCID iD，如 `0000-0002-1825-0097`，然后点击“同步 ORCID”。
   - **加载示例画像**：数据均为虚构，用于快速体验可视化与简历导出。
   - **手动填写**：先完善基本资料，再添加教育经历与成果。
3. 在 **数据接入** 中可按需使用 Web of Science、ResearchGate 链接和文件导入。
4. 打开 **简历工坊**，选择中文或英文，点击对应按钮即可下载 DOCX；也可以打印为 PDF。

## 数据与隐私

- 画像保存在本机，由插件 Host 半边写入本地文件；优先使用 `$DSH_PROFILE_DIR/data/scholar-atlas/profile.json`，否则使用 `~/.dsh/profiles/default/data/scholar-atlas/profile.json`。
- 外部网络请求只在你点击同步/检索时发起：`pub.orcid.org`、`api.openalex.org`、`api.clarivate.com`。
- Web of Science API Key 仅用于当次请求，不写入画像文件。
- ResearchGate 不提供自动抓取；抓取其页面既不稳定也不符合其服务条款。

## 开发

```sh
npm run build     # 从 src/*.js 生成 client.js
npm test          # 导入器、provider 合并、简历模型、DOCX、locale 测试
npm run market    # 生成 market/index.json（需要已提交的 Git commit）
```

目录结构：

| 路径 | 说明 |
| --- | --- |
| `index.js` | Host 半边：本地持久化与 ORCID / WoS 代理路由 |
| `lib/providers.js` | ORCID、OpenAlex、WoS Starter 适配器 |
| `src/*.js` | Client 源码；`scripts/build.mjs` 拼接生成 `client.js` |
| `client.js` | 浏览器端已构建产物（安装时直接使用） |
| `locale/` | 插件管理器显示的元数据 |
| `market/` | 自定义 DSH 插件市场索引 |
| `tests/` | Node 逻辑测试与 DOCX 校验脚本 |

生成的中英文 DOCX 示例可通过 `python tests/validate_docx.py` 校验（需要 `python-docx`）。

## English

Scholar Atlas is a DeepSeek Harness plugin that adds a **Scholar Atlas** entry to the left sidebar and opens an academic profile and CV studio. It can sync ORCID public records, enrich metrics with OpenAlex, search the Web of Science Starter API with your own API key, import BibTeX / RIS / WoS text / CSV, and export a Chinese or English CV as an editable DOCX.

Install from this repository's own DSH plugin market index by adding `market/index.json` under **Plugins → Discover → Add index source**, or install the tarball attached to the GitHub Release. See the Chinese sections above for details. The interface and CV output are available in Chinese and English.

## License

[MIT](LICENSE)
