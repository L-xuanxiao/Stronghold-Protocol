# Android 验证与发布记录

## 2026-12-05：v0.4.2 第三期下半验证与正式发布

本轮从 Android v0.4.0 跟进作者 v0.4.1 和 v0.4.2。锁定 `v0.4.2 / 41776f6cc7b644a809ea5133502fdd92b9baf5cc`，官方完整包 1199194087 bytes，SHA256 为 `05266fd656c7b1fe8f43faddf60480293d34e170576b3deb87faf447a4f4def3`。

- **门禁根因与修复**：上游规程大厅按个人/联合页签显示入口，旧规则要求独立/同盟同时出现；首轮 [47480891348](https://github.com/L-xuanxiao/Stronghold-Protocol/actions/runs/47480891348) 实际服务就绪且进入第三期下半，报 `visible game DOM was not ready: lobby`。另有测试脚本仅对 0.4.0 关闭更新说明，以及手动打开与自动弹窗并发的问题。修复提交 `c0ade4534`、`ca3768724`、`10c500b0d` 验证当前版本说明、两个页签及入口，并根据阅读标记等待自动弹窗或手动打开。大厅被说明遮挡时必须失败。
- **负向对照**：新增页签和弹窗回归在修复前分别失败；当前规则拒绝中间候选 [47481392355](https://github.com/L-xuanxiao/Stronghold-Protocol/actions/runs/47481392355) 实际被遮挡的大厅。该候选仅保留诊断，不发布。两轮独立只读审阅覆盖运行依赖、资源裁剪边界、真实选择器及弹窗竞态。
- **最终候选**：[47482627964](https://github.com/L-xuanxiao/Stronghold-Protocol/actions/runs/47482627964) 全部通过，源码为 `10c500b0d`，实际锁文件由机器人 `870abdaaf` 写回。`android-v0.4.2-100087` 草稿含 12 个附件。
- **构建与资源**：ARM64 Release / x86_64 Debug 构建通过，Android 单元测试 18/18，lint 0 错误、5 警告。离线游戏 40,774 个文件 / 1749300129 bytes，40,214 项素材引用无缺失。云端移动测试 35/35，本地 34 通过、1 因无 Bash 跳过。上游版本配置/更新日志/规程数据专项测试 20 通过、1 因缺官方活动表跳过，部分场景检查因没有本机官方数据缓存未执行实际对照；官方大厅组件测试 11/11。
- **16 KB 断网模拟器**：API 36、16 KB 页、8 GiB 内存。清数据断网首启至关闭更新说明并进入大厅 37.371 秒。六个大厅检查点的实际 DOM 均无更新说明遮挡。默认版本为 `act3autochess@V3_1_1`，个人/联合页签、极速模拟单项、20 个规程等级、创建/加入同盟入口通过。WebSocket、Activity 销毁重建、昵称保留及同一 Node 服务进程通过。
- **签名与摘要**：原包名及长期签名一致，ZIP 16 KB 对齐通过。APK 1231636150 bytes，SHA256 为 `c56c9d44c36f10ea4c1b90a97cffb21df3e90af31fed754ea94adb13784855cf`，与候选附件摘要一致。
- **正式发布**：[门禁 47483769290](https://github.com/L-xuanxiao/Stronghold-Protocol/actions/runs/47483769290) 实际重新校验同一 APK 的签名、包名、版本和摘要。北京时间 13:26:45，[Android v0.4.2](https://github.com/L-xuanxiao/Stronghold-Protocol/releases/tag/android-v0.4.2-100087) 成为 latest，公开唯一 APK 大小与 SHA256 等于候选；完整 Release 正文等于 `RELEASE-NOTES.md`。源码标签 `91d5ccf72` 含真实 v0.4.2 / 100087 锁文件。`inputs-android-v0.4.2-100087` 草稿保留全部 12 个原附件，名称、大小和摘要均一致。旧正式 v0.4.0 保留。
- **未验证**：完整对局、历史版本玩法、主题/特效实际渲染、插件功能及跨升级保留、正式签名真机覆盖升级、双设备联机、Doze、网络切换、API 24 和低内存设备。本轮未操作真机，未运行上游全量测试。作者仍将单人规程等级 15–20 的普通敌人强度标为推定值。

证据位于忽略目录 `mobile/build/qa/update-20261205/`，首轮失败见 `failed-cloud/`，中间候选见 `cloud/`，最终验收见 `final-cloud/`、`final-lock/`、`final-candidate/` 和 `final-candidate-api.json`。最终六个大厅状态、极速/20 等级、同盟入口及默认版本另以断言逐项复核。发布证据见 `published.json`、`inputs-backup.json` 和 `47483769290-publish.log`，最终构建日志为 `47482627964-build.log`。

## 2026-11-17：v0.4.0 规程验证与正式发布

上游锁定到 `v0.4.0 / b6d8b2ef46ed2da69585ea437c627c5fc2b4145e`。官方完整包 1145084137 bytes，SHA256 为 `aded7ef95d8494e377154a4e0db55cb317866518497ff3cab2d8b280e63a0b45`。

- **修复**：Android 裁剪清单漏掉上游标题页请求的 `CHANGELOG.md`。回归用例修复前报 `ENOENT`，修复后通过。实际裁剪后的 v0.4.0 服务返回 HTTP 200，正文与上游一致。修复提交 `9486c179`。
- **构建**：[候选 44001290894](https://github.com/L-xuanxiao/Stronghold-Protocol/actions/runs/44001290894) 通过 ARM64 Release、x86_64 Debug 和移动工具测试。Android 单元测试 18/18，lint 0 错误、5 警告。离线包包含 39,993 个文件，校验 39,509 项素材引用，无缺失。解压内容共 1628185583 bytes。
- **断网模拟器**：API 36、16 KB 页、8 GiB 内存。清数据后确认没有默认外部网络。更新说明显示规程正文，登录后默认规程独立模拟提供极速模拟和 20 个可选等级。WebSocket、Activity 销毁重建、昵称保留和同一 Node 进程均通过。本轮从启动到关闭更新说明并进入大厅为 56.046 秒。
- **签名**：原 Android 包名和长期证书一致，ZIP 16 KB 对齐通过。签名 APK 1175889590 bytes，SHA256 为 `49cee1a1b356373c8289a685ab63dd2e9520bad05a10d37aec27f74c9d341d56`，与候选附件摘要一致。候选含 12 个附件，实际锁文件见机器人提交 `b4fe6fc8`。
- **发布**：[发布门禁 44002957637](https://github.com/L-xuanxiao/Stronghold-Protocol/actions/runs/44002957637) 重新验证同一 APK 的签名、包名、版本和 SHA256。北京时间 10:28:59，[正式版](https://github.com/L-xuanxiao/Stronghold-Protocol/releases/tag/android-v0.4.0-100083) 成为 latest。唯一公开附件的大小及摘要与候选相同，Release 正文与 `RELEASE-NOTES.md` 一致。公开标签指向含实际锁文件的 `7ee8d64b`。`inputs-android-v0.4.0-100083` 草稿保留全部 12 个原附件，名称、大小和摘要均一致。上一正式版 v0.3.3 保留。
- **未验证**：完整对局、历史版本完整玩法、主题和特效渲染、插件功能和跨升级保留、正式签名真机覆盖升级、双设备联机、Doze、网络切换、API 24 和低内存设备。本轮未操作真机，也未运行上游全量测试。

云端报告及候选元数据保存在忽略目录 `mobile/build/qa/update-20261117/`。模拟器证据包括 `release-notes.json`、`regulation-solo.json` 和 `smoke.json`。

2026-10-25 的[正式 Release](https://github.com/L-xuanxiao/Stronghold-Protocol/releases/tag/android-v0.3.3-100046)为 v0.3.3，内部 versionCode=100046、安装界面 versionName=0.3.3；仅上传 `Stronghold-Protocol-0.3.3-arm64-v8a.apk`，前一稳定 v0.3.1 及更早版本继续保留。包名 `io.github.strongholdprotocol.mobile`，长期签名证书指纹见 `signing.json`。手机实际测试的首版为 v0.1.2 / `9d404199df76f862eff7385b82f952ab0498f4c5`、code1；用户于 2026-10-04 终止剩余真机测试，本任务未继续向手机安装新包或执行真机测试。

## 2026-10-25：v0.3.3 大厅门禁修复与发布

本轮在主工作区 xx/android 维护，用户明确要求修复后正式发布。锁定作者 v0.3.3 / f07b8965061bbc311ad7aa815879b09264a1e47d，完整官方归档 861090941 bytes、SHA256=1bfc651096ff4c44b76296717bd605220b5204714722832140a3d407153cd2be；未将 fork 分支作为游戏输入。

失败运行 [40144373716](https://github.com/L-xuanxiao/Stronghold-Protocol/actions/runs/40144373716)为 schedule，APK 编译及服务器启动成功，实际 lobby.json 与截图证明已进入新版大厅。v0.3.3 不再常驻“选择模拟协议”标题和昵称，旧断言误报。修复 b8dfcc41 用 store 的真实大厅路由及 me.name 验证身份，并同时要求可见 DOM 有独立/同盟模拟入口；重建复用同一大厅规则，保留标题页昵称恢复、断网、WebSocket、实际销毁和同进程校验。实际失败 DOM 对旧规则的负向对照成立；新增回归拒绝标题页、错误路由、错误昵称及缺失入口。独立只读审查未发现门禁削弱。

| 检查 | 实际结果 |
| --- | --- |
| 移动工具 | 本机 33 通过/1 跳过（无 Bash）；云端 33 通过/1 跳过（无完整 Gradle 8.13 缓存的 wrapper 探针），随后实际 Gradle 构建通过；语法及 diff 检查通过 |
| Android | ARM64 Release / x86_64 Debug 构建通过，单元 18/18，lint 0 errors / 5 warnings |
| 完整资源 | 32725 文件 / 1218622909 bytes，32234 项素材引用无缺失；bundleId=game-0.3.3-b9c5917447e9f404876606d8，DEFLATE ZIP SHA256=ba86f92bc829ea497bad71da17b8687041a89c2a880f065dd48656293eed378b |
| API36 / 16 KB / 8 GiB 离线模拟器 | 清数据断网首启、实际大厅路由和 AndroidQA 昵称、双入口、WebSocket、Activity 销毁重建通过；前后同一服务进程，昵称恢复；单次启动至大厅 28.912 秒，截图人工核对 |
| 候选 | [40153397498](https://github.com/L-xuanxiao/Stronghold-Protocol/actions/runs/40153397498)全部成功；android-v0.3.3-100046 草稿 12 个完整输入，机器人 7bec0fda 已写回真实锁文件并同步主工作区 |
| 签名与对齐 | 原包名/长期证书一致，ZIP 16 KB 对齐通过；签名 APK 890701494 bytes，SHA256=064f80063b3432fbcba63191e094fa06ef048ffe7d7b85fdaa0eee06f4e5701f，与候选 GitHub 附件摘要一致 |
| 正式发布 | [门禁40154093889](https://github.com/L-xuanxiao/Stronghold-Protocol/actions/runs/40154093889)成功；北京时间2026-10-25 10:22:19发布为latest，仅公开同一APK；摘要/大小/完整正文均与已审查候选及说明一致，源码标签f305b278含真实锁文件，12个输入保留于inputs-android-v0.3.3-100046草稿；旧稳定版保留 |

本次保留已验收的流式 level6 无损压缩，不重新执行固定 v0.3.1 的 A/B；新包体积不能用于推导同输入压缩收益，单次首启不能作为性能中位数。解压后仍约1.22 GB，不宣称运行内存或最终安装占用同比下降。发布说明基于作者正式 v0.3.2/v0.3.3，并注明历史版本预览与推算限制、作者有意偏差及 Android 未验证范围。

最近连续 schedule 记录包含 39798373819、39876922999、39970339129、40043391417、40099295921；本次40144373716也是已触发后失败，不能解释为漏触发。北京时间06:00/18:00调度不变，不保证平台准点或必达。

证据均相对 mobile/build/qa/update-20261025/：failed.log、failed-cloud/ 为原失败；tooling-tests.log 为本机回归；upstream-release.json、upstream-v032.json 为作者说明；candidate-lock/、candidate/、candidate-api.json 为真实锁定输入及签名/构建数据；build.log、candidate-run.log、candidate-run.json 为成功流水线；publish.log、published.json、inputs.json、source-tag.json 为正式发布与收尾核验证据；success-cloud/build/qa/ 为断网、DOM、截图和 smoke.json，success-cloud/android/ 为单元和 lint 报告。codebase-memory list_projects 返回 Transport closed，使用定向源码回退。

未运行上游全量游戏测试，未恢复真机操作。完整对局、历史版本完整玩法、特效/语音真机表现、插件导入导出/沙箱/跨升级保留、正式签名真机覆盖升级、双设备、Doze、网络切换及 API24/低内存设备兼容性仍待验证；模拟器结果不代表这些项目验收，当前对局无跨进程存档。

## 2026-10-19：v0.3.1 完整离线压缩候选

本轮只交付压缩候选，不正式发布。固定作者 v0.3.1 / b3deebdae4a92642c007d217a1a4573e5d3612c5，原运行时、字体、包名和长期签名不变，全部素材保留。游戏内层 ZIP 采用固定 level6 的流式 DEFLATE，默认 STORE 及运行时备份不变，外层 APK 不重复压缩；安装器安全、空间、回退和资源保留策略未调整。

实现提交 4eb528a4。新增归档回归在旧实现上按预期失败；修复后文本/二进制/空文件/中文路径、确定性、短写、CRC/长度/截断、失败保留旧输出均通过。固定 STORE 样本与改造前 SHA256 同为 cab5cc5dbf504adea2a200fb73a4ad0722acd0684e1b1c275ef789b00dc11b51。完整 STORE 游戏 ZIP 摘要也与原正式 v0.3.1 构建一致，未混入新上游或改变游戏内容。

[候选工作流 39190129639](https://github.com/L-xuanxiao/Stronghold-Protocol/actions/runs/39190129639) 使用手动 compression_benchmark，独立 Python ZIP 实现逐文件核对两种归档的路径、数量、CRC、解压大小及 SHA256。32009 个文件全部一致，31629 项素材引用无缺失；bundleId 均为 game-0.3.1-4aba07a067b93b4fc3831940，解压后内容为 1180073139 bytes。

| 指标 | STORE 基线 | DEFLATE level6 |
| --- | ---: | ---: |
| 资源 ZIP bytes | 1185981079 | 839691444 |
| ZIP 写入耗时 | 19.255 秒 | 42.821 秒 |
| 同输入 ARM64 未签名 APK bytes | 1221361339 | 875071703 |
| 清数据断网首启 1 | 32.010 秒 | 28.680 秒 |
| 清数据断网首启 2 | 24.738 秒 | 28.220 秒 |
| 清数据断网首启 3 | 24.276 秒 | 26.567 秒 |
| 首启至大厅中位数 | 24.738 秒 | 28.220 秒 |
| ARM64 Gradle 构建 | 27.60 秒 | 26.75 秒 |
| x86_64 Gradle 构建 | 22.19 秒 | 20.44 秒 |

两种包的 APK 缩减为 28.35%，首启中位数增加 14.08%，满足至少10%缩包、首启不超过基线120%的门槛。三轮首启交错执行于同一 API36 / 16 KB / 8 GiB 模拟器；计时从启动 Activity 至实际昵称进入大厅，不包含安装和 Gradle 构建。Gradle 顺序执行存在缓存差异，构建秒数仅记录实况，不据此推断压缩提高构建速度。

未压缩→压缩覆盖升级保留昵称 AndroidQA、真实游戏设置（bgm0.35 / muted=true / quality=low）；.verified 的 inode、mtime、64字节长度及摘要均不变，证明同 bundleId 未重解压。升级至大厅12.511秒。七轮均保留 WebSocket、Activity 真正销毁/重建及同一 Node 进程检查，截图已人工查看。

本机移动工具31通过/2环境跳过；云端移动工具33项全部通过，无跳过，Android 单元18/18、lint 0 errors/5 warnings，两 ABI 四份对照/候选 APK 构建通过。压缩 ZIP SHA256=56fd9f2f08f14272399b95a408bf2bdb80b94f74c07cf9270f92db0295b1cf26，STORE ZIP SHA256=a54cb7cfa11029c0561dae3a9aa44d1ad9aea13e62940e66a8d3f030b7f6057c。

首次签名与附件上传已通过，收尾跨分支写回失败：sign 作业从浅签出的测试分支写向 codex/android，被 Git 拒绝 fetch first，远端并没有用户新提交。已由维护者先将通过 A/B 的 4eb528a4 快进到 Android 分支，首次草稿保留为 diagnostic-android-v0.3.1-100033，仅重跑失败的 sign 作业，未重跑或放宽 A/B。签名收尾 attempt2 全部成功，机器人实际锁文件提交6b6e5ec8。最终草稿 android-v0.3.1-100033 的12个输入完整，签名与ZIP16KB对齐检查通过；实际签名APK为875083446 bytes，SHA256=089505d278b7074dc40b39985d2178d1c874907ebbe0d930ab837916853f364e，包名及长期证书一致。正式latest仍是android-v0.3.1-100032，未运行正式发布流程。

证据在忽略目录 mobile/build/qa/compression-20261019/：cloud/build/qa/compression-benchmark.json 为完整对照汇总，compression-archives.json 为资源清单与归档摘要，compression-baseline-* / compression-compressed-* / compression-upgrade-* 为分轮日志、DOM、截图和设置/marker证据；Android报告位于 cloud/android/。candidate/ 为签名元数据，attempt1.log / attempt2.log 为完整流水线记录，failed.log 为首次写回失败证据，final-candidate-api.json / stable-latest.json 为最终草稿与稳定版元数据。

未运行上游全量游戏测试，未恢复真机操作。完整对局、正式签名真机覆盖升级、低内存/API24及其他真实设备性能仍未验证，模拟器28.220秒不能作为所有手机的首启承诺。解压后游戏文件仍约1.18GB，APK缩小不代表运行内存或安装后全部占用同比减少。

## 2026-10-18：v0.3.1 更新与发布

本轮锁定作者 `v0.3.1 / b3deebdae4a92642c007d217a1a4573e5d3612c5`，完整官方归档 845522197 bytes、SHA256=`d2f48f7fd2698f330b86c897d93ada2d7066825593cce4de8add46dfa68c3db1`。用户明确授权构建和正式发布；本轮不追加真机测试，继续跳过上游全量游戏测试。

首次候选 [39102504604](https://github.com/L-xuanxiao/Stronghold-Protocol/actions/runs/39102504604) 的两 ABI 构建、单元和 lint 通过，16 KB 离线启动失败，未签名/发布。真实日志 SP_ERROR 指向工作台新增 `acorn`；真实裁剪目录继续发现 Forge 导入器静态依赖的 `tools/assets/official-tables.mjs` 缺失。修复 c1aaa80a 仅补齐 acorn 及 official-tables/cache/sources/network/env-proxy 依赖链，沿用拒绝符号链接的复制逻辑；按新版入口/依赖是否存在兼容旧版恢复构建，未修改游戏规则、运行时锁、签名或工作流门禁。两个负向对照均复现缺失模块错误，修复后真实 v0.3.1 裁剪目录输出 SP_READY；移动工具本地 22 通过、2 环境跳过（无 Gradle 分发缓存、无 Bash），无失败。图谱 MCP 本轮 Transport closed，已按技能回退到定向源码核实。

云端复验 [39103409573](https://github.com/L-xuanxiao/Stronghold-Protocol/actions/runs/39103409573) 全部成功，候选 `android-v0.3.1-100032`，机器人已写回实际锁文件（ccaad3f4）。旧版本 fixture 在不提供新版依赖时仍能打包，兼容检查通过。

| 检查 | 实际结果 |
| --- | --- |
| 移动工具 | 云端 23 通过、1 个无 Gradle 分发缓存探针跳过、0 失败；实际 Gradle 构建通过 |
| Android | ARM64 Release / x86_64 Debug 构建通过；单元 18/18、lint 0 errors / 5 warnings |
| 资源 | 32009 文件 / 1180073139 bytes；31629 项素材引用无缺失；资源 ZIP SHA256=`a54cb7cfa11029c0561dae3a9aa44d1ad9aea13e62940e66a8d3f030b7f6057c` |
| API36 / 16 KB / 8 GiB 离线模拟器 | 清数据断网首次解压、昵称进入大厅、WebSocket、Activity 销毁重建及昵称保留通过；app3694 / Node4259 不变，uptime8→14，sockets=1；截图已人工查看 |
| 签名与候选输入 | 12 个完整附件；包名及长期证书一致，签名及 ZIP 16 KB 对齐通过；APK 1221371574 bytes，SHA256=`60a16ff614d255382bfb1b9f34b6924f9bcaa584ffea06518fafd6f881d20391`，候选附件 digest 一致 |
| 正式发布 | [39104118102](https://github.com/L-xuanxiao/Stronghold-Protocol/actions/runs/39104118102) 成功，实际重新核对签名、包名、版本和摘要；北京时间 2026-10-18 14:28:59 发布并设为 latest，公开唯一 APK 与候选摘要一致；12 个完整输入保留在 `inputs-android-v0.3.1-100032` 草稿；源码标签 8bc6575b 含真实 v0.3.1 锁文件，v0.3.0 保留 |

成功报告在 `success-cloud/`，完整日志 `success-build.log`，实际候选锁与元数据在 `final-lock/`、`candidate/`；正式元数据 `published.json`、`inputs.json` 与发布日志 `publish.log` 保存同目录。公开完整正文与 RELEASE-NOTES.md 核对一致，源码标签锁文件与候选一致；主工作区 clean，HEAD 保持 5e45d2b6。以上路径相对 `mobile/build/qa/update-20261018/`。

失败日志、Android 报告、实际锁文件、上游 Release 元数据及裁剪目录启动证据保存在忽略目录 `mobile/build/qa/update-20261018/`。最后可见 schedule 仍为 10 月 14 日，原定北京时间 06:00/18:00 不变；手动构建不能证明平台漏触发已修复。

完整对局、新界面/特效/语音真机表现、插件导入导出/沙箱/跨升级保留、正式签名覆盖升级、双设备、Doze、网络切换及 API24/低内存设备仍待验证。上游 Forge 导入部分池外干员数据需联网，不能宣称所有新插件功能均离线可用。当前对局不支持跨进程存档。

## 2026-10-17：v0.3.0 补跑、资源容量兼容与发布

上游于北京时间 10 月 16 日 01:34 发布 v0.3.0，fork 最后 schedule 运行 [38584061065](https://github.com/L-xuanxiao/Stronghold-Protocol/actions/runs/38584061065)为 10 月 14 日 22:50，使用移除上游全量测试后的 ee1ff7f，正常检查并跳过构建。之后未见新的定时记录；Actions enabled、工作流 active、默认分支 codex/android、cron `0 10,22 * * *` 均正常。无法从公开 API 确认漏触发的具体平台原因；保留北京时间 06:00、18:00，后续定时恢复待观察，不将手动补跑当作修复 GitHub 调度的证据。

手动补跑 [38992246565](https://github.com/L-xuanxiao/Stronghold-Protocol/actions/runs/38992246565)锁定 `v0.3.0 / c24e17eec3af1e6dedfa9935a6d15245cf2f4586`，完整官方归档 840526600 bytes、SHA256=`5bf3cf3797902e8441aca211706630254c7ebb9636fa0baf301e6c179efcd5b7`。APK 编译成功，离线启动失败；实际资源报告为 31874 文件 / 1172281001 bytes，超过安装器原 30000 文件及 4 MiB 清单容量，同时旧提取规则未纳入新增 `data/local-fx.json`。

修复 3901b01c 将清单与 ZIP 文件数共用 60000 上限，清单有界容量为 16 MiB，保留 4 GiB 资源总量、路径/重复条目/符号链接/哈希/ZIP64 拒绝等校验；从官方归档提取特效索引并验证其素材引用。没有修改游戏规则、长期运行时或签名。

随后运行 38993437062 的资源已扩展为 31875 文件 / 1173502409 bytes、31610 项素材引用无缺失，但启动仍失败。运行 38994253051 增加仅调试包的启动错误日志，并在健康检查前处理首次全屏系统提示后，明确得到 `SP_ERROR: Cannot find module .../tools/assets/skel.mjs imported from .../server/plugins/pack.js`。修复 f044a029 只补齐服务器静态导入的 skel、anim-roles、atlas 三个工具文件，复用现有源码裁剪与拒绝链接的复制逻辑；真实 v0.3.0 裁剪目录已能发出 SP_READY，未将原仓库启动成功误当成打包目录完整的证明。

| 检查 | 实际结果 |
| --- | --- |
| 安装器本地回归 | 旧实现的 31874 文件 ZIP 与超过 4 MiB 清单两个对照均失败；修复后 12/12 通过，包含超过 60000 文件、超大清单、路径、链接、损坏更新和旧版本保留检查 |
| 移动工具本地回归 | 特效引用校验与缺失服务器解析器两个负向对照均失败；最终共 24 项，23 通过、1 个无 Gradle 缓存 wrapper 探针跳过、0 失败；真实裁剪目录启动就绪 |
| 上游全量测试 | 按用户要求未运行；不宣称验证上游全部游戏规则 |
| Android 构建、单元与 lint | ARM64 Release、x86_64 Debug 构建通过；单元 18 通过、0 失败/跳过；lint 0 errors / 5 warnings；云端移动工具 23 通过、1 个 wrapper 缓存探针跳过 |
| 完整资源 | 31878 文件 / 1173526785 bytes，31610 项素材引用无缺失；资源 ZIP SHA256=`8bd35ebf677b0b5bacb6264b71afd7e44fbb1ca3bf1842d95acd79a8944522c0`，包含官方特效清单和服务器素材解析器 |
| API36 / 16 KB / 8 GiB 离线模拟器 | 清数据断网首次解压、昵称进入大厅、WebSocket 和 Activity 真正销毁/重建通过；app3650 / Node3925 不变，uptime5→9、sockets=1 |
| 云端候选 | [38995166945](https://github.com/L-xuanxiao/Stronghold-Protocol/actions/runs/38995166945)全部成功，内部 code100030；12 个完整候选附件，含源码、实际锁文件、签名/摘要及运行时输入；机器人已写回 v0.3.0 锁文件 |
| APK 签名及对齐 | ARM64 APK 1214801590 bytes，长期证书一致，签名及 ZIP 16 KB 对齐通过；SHA256=`cffbce65c037db1581390329a27b7be692d61b52600df83cd22fad2832893bf4`，与候选附件摘要一致 |
| 正式发布 | [发布门禁 38995873245](https://github.com/L-xuanxiao/Stronghold-Protocol/actions/runs/38995873245)成功，实际核对真实签名、包名、版本与摘要；北京时间 2026-10-17 10:42:06 发布并设为 latest，公开唯一 APK 与候选摘要相同，正文与本轮说明一致；源码标签 3727dc29 含实际 v0.3.0 锁文件，12 个完整输入保留在 `inputs-android-v0.3.0-100030` 草稿，上一稳定 v0.2.6 保留 |

成功模拟器及 Android 报告位于忽略目录 `mobile/build/qa/update-20261017-cloud/`，完整构建日志 `update-20261017-build.log`，最终锁文件 `update-20261017-final-lock/`，候选签名/资源元数据 `update-20261017-candidate/`，正式 API 元数据和发布日志 `update-20261017-published.json`、`update-20261017-publish.log`。已核对公开附件字节摘要、规范化换行后的完整正文、远端源码标签及备份草稿；未重新构建正式包，未改动用户主工作区。定时配置仍为北京时间 06:00、18:00，本次手动发布不能证明 GitHub 定时调度已经恢复。

失败报告在忽略目录 `mobile/build/qa/update-20261017-failed-cloud/`、`update-20261017-fixed-failed-cloud/`、`update-20261017-diagnostic-cloud/`，对应本轮保存的失败和构建日志；直接 JVM 安装器对照与通过记录在 `mobile/build/qa/installer-unit/`，源码裁剪对照与真实启动记录为 `update-20261017-source-before.log`、`update-20261017-source-after.log`、`update-20261017-staged-startup.log`。本轮不操作真机；完整对局、官方特效/语音真机表现、插件导入导出/沙箱/跨升级保留、正式签名覆盖升级、双设备、Doze、网络切换及 API24/低内存设备兼容性仍待验证。

## 2026-10-14：v0.2.6 构建修复与发布

本轮开始时远端最新正式版为 v0.2.4 / `android-v0.2.4-100018`，v0.2.5 仅有候选草稿。本轮锁定作者 `v0.2.6 / 488db49f11daf862b67ce26fa4cf89aa6cba2466`，使用完整官方归档 583440026 bytes、SHA256=`8ad71ab1111438c483daddf3cba116d20058a5bb813d9a16eccef087a28e2866`。

失败基线：[10 月 13 日运行](https://github.com/L-xuanxiao/Stronghold-Protocol/actions/runs/38437528900)及[10 月 14 日运行](https://github.com/L-xuanxiao/Stronghold-Protocol/actions/runs/38492263596)均在 4 GiB / API36 / 16 KB 模拟器首次启动时，被 Android lowmemorykiller 杀掉前台应用（RSS 分别 315272/287968 KiB），随后等待服务器超时；后一轮上游 6335 通过、27 跳过、0 失败，工具 21 通过/1 跳过、Android 单元 15 通过、两种 ABI 的 APK 编译成功。宿主约 14.9 GiB 可用内存，未发生宿主 OOM；失败点属于模拟器内存压力，不是 APK 编译失败。

修复仅把 CI 模拟器 RAM 从 4 GiB 调为 8 GiB（16 GiB 宿主），保留 API36 / 16 KB 镜像、无外网清数据首次启动、完整资源校验、实际可见界面、WebSocket、Activity 真正销毁/重建及签名门禁。未更改游戏规则、运行时、签名或放宽超时；不将此修复作为低内存手机已验收的证据。配置检查和现有更新/权限/同步回归 5/5 通过。

[修复后的完整流水线](https://github.com/L-xuanxiao/Stronghold-Protocol/actions/runs/38562008092)已全部成功，内部 code100025；失败的启动门禁已在相同 API36 / 16 KB 镜像、相同游戏提交上通过。

| 检查 | 实际结果 |
| --- | --- |
| 上游源码测试 | 共 6362 项，6335 通过、27 跳过、0 失败；保持原有断言和串行执行 |
| 移动工具回归 | 共 22 项，21 通过、1 个无缓存 wrapper 探针跳过、0 失败；后续实际 Gradle 构建成功 |
| Android 构建、单元与 lint | ARM64 Release、x86_64 Debug 构建通过；单元 15 通过、0 失败/跳过；lint 0 errors / 5 warnings |
| 完整资源 | 13355 文件 / 784391863 bytes，13295 项素材引用无缺失；资源 ZIP SHA256=`4bb74a50990550606b687e03242614834431165e3425cae8e6a1350915ee9194` |
| API36 / 16 KB / 8 GiB 离线模拟器 | 清数据断网首次解压、昵称进入大厅、WebSocket 和 Activity 真正销毁/重建通过；app3574 / Node3810 不变，uptime8→12、sockets=1；未验证新版完整对局及官方场景的真机表现 |
| APK 签名及对齐 | ARM64 APK 821253814 bytes，内部 code100025；长期证书一致，签名作业通过；SHA256=`c420c8e5ea56add99ef50655a303c5dfc2513209bd357ec8fcd9ea20f394138b`，与候选附件摘要相同 |
| 候选构建输入 | 实际 12 个附件完整，含源码、锁文件、运行时输入和签名/摘要记录；正式发布时保留为 `inputs-android-v0.2.6-100025` 草稿 |
| 正式发布 | [发布工作流](https://github.com/L-xuanxiao/Stronghold-Protocol/actions/runs/38566599402)成功，实际核对签名、包名、版本及摘要；北京时间 2026-10-14 20:48:59 正式发布并设为 latest，公开唯一 APK 与候选摘要一致。源码标签指向 c57e997，含实际 v0.2.6 锁文件；上一稳定 v0.2.4 保留 |

诊断报告保存在忽略目录 `mobile/build/qa/update-20261014-failed-cloud/`、`mobile/build/qa/update-20261014-previous-failed-cloud/`，失败日志为 `mobile/build/qa/update-20261014-failed.log`；本轮成功报告为 `mobile/build/qa/update-20261014-cloud/`，构建日志 `mobile/build/qa/update-20261014-build.log`，候选元数据 `mobile/build/qa/update-20261014-candidate/`。不追加已被用户终止的真机测试；完整新版对局、官方场景及音频真机表现、正式签名覆盖升级、双设备、Doze、网络切换、API24 / 低内存设备兼容性仍待验证。

正式 Release 正文已逐字核对，与 `RELEASE-NOTES.md` 一致；12 个完整输入保留在 `inputs-android-v0.2.6-100025` 草稿。公开元数据与发布日志为 `mobile/build/qa/update-20261014-published.json`、`mobile/build/qa/update-20261014-publish.log`。发布使用已验证候选原字节，未再次构建或安装到手机；计划检查继续保持北京时间 06:00、18:00。

## 2026-10-09：v0.2.2 构建与发布

本轮锁定作者 `v0.2.2 / 62eb113419123d9a3a63606107bbf85230c5dd2f`。排查期间原有定时任务自动启动，[候选完整流水线](https://github.com/L-xuanxiao/Stronghold-Protocol/actions/runs/37922822606)全部通过，未重复触发构建。用户随后明确授权正式发布，只公开同一份 APK；未恢复真机操作。

| 检查 | 实际结果 |
| --- | --- |
| 上游完整源码测试 | 共 5706 项，5684 通过、22 跳过、0 失败；保持上游断言 |
| 移动工具回归 | 共 21 项，20 通过、1 个无缓存 wrapper 探针跳过、0 失败；后续实际 Gradle 构建成功 |
| Android 构建、单元与 lint | ARM64 Release、x86_64 Debug 构建通过；单元 15 通过、0 失败/跳过；lint 0 errors / 5 warnings |
| 完整资源 | 12897 文件 / 708709108 bytes，12920 项素材引用无缺失；资源 ZIP SHA256=`b091d95d862506a038e958b67ef727db81375c1e35ff23360103bb2e05f7a4fe` |
| API36 / 16 KB 离线模拟器 | 清数据断网首次解压、实际昵称进入大厅、WebSocket 与 Activity 销毁/重建通过；app3590 / Node4395 不变，uptime11→16、sockets=1；未验证新版完整对局及新增语音听感 |
| APK 签名及对齐 | ARM64 APK 745465526 bytes，内部 code100013；长期签名证书一致，签名作业实际验证签名和 ZIP 16 KB 对齐；SHA256=`f67345d11c97c059dce953a11b8dd8cee2dc3e5791975c377ed6f5f969038d13`，与 GitHub 候选附件摘要相同 |
| 候选构建输入 | 12 个附件完整，含源码、锁文件、运行时输入和签名/摘要记录；正式发布时保留为 `inputs-android-v0.2.2-100013` 草稿 |
| 自动更新配置 | 远端默认分支已确认 cron `0 10,22 * * *`，对应北京时间 06:00、18:00；更新选择与同步回归 4/4 通过，真实上游数据确认当前锁定 v0.2.2 时跳过重复构建；新时间点实际调度待观察，GitHub 不保证准点 |
| 正式发布 | [发布工作流](https://github.com/L-xuanxiao/Stronghold-Protocol/actions/runs/37926833460)通过：重新核对候选真实签名、包名、版本和校验值；公开唯一 APK 附件摘要一致。北京时间 2026-10-09 19:57 发布并设为 latest；源码标签指向 cf81695，包含本轮实际锁文件；保留上一稳定 v0.2.1，不重新构建 APK |

本轮报告保存在忽略目录 `mobile/build/qa/update-20261009-cloud/`，构建日志为 `mobile/build/qa/update-20261009-build.log`，签名与资源元数据为 `mobile/build/qa/update-20261009-candidate/`；公开元数据和发布核验日志分别为 `mobile/build/qa/update-20261009-published.json`、`mobile/build/qa/update-20261009-publish.log`。正式 Release 正文与本轮整理说明一致，12 个构建输入完整保留在备份草稿。仅复用已完成的云端构建及已有发布门禁，不追加真机测试或重复完整测试。剩余完整对局、新语音听感、正式签名覆盖升级、双设备、Doze、网络切换和 API24 设备兼容性仍待验证。

## 2026-10-07：v0.2.1 构建与发布

本轮锁定作者 `v0.2.1 / c2a2ef778cf728ff29b953b9842b2a39b1e9cbea`。[候选完整流水线](https://github.com/L-xuanxiao/Stronghold-Protocol/actions/runs/37636177991)已通过；用户要求不追加过多测试，并在当前检查通过后正式发布，仅公开 APK。未恢复真机操作。

| 检查 | 实际结果 |
| --- | --- |
| 上游完整源码测试 | 共 5162 项，5145 通过、17 跳过、0 失败；保持上游断言，文件串行执行 |
| 移动工具回归 | 共 21 项，20 通过、1 个无缓存 wrapper 探针跳过、0 失败；后续实际 Gradle 构建成功 |
| 原有四组 CI | [Windows/Linux × Node22/24](https://github.com/L-xuanxiao/Stronghold-Protocol/actions/runs/37636177943)全部通过 |
| Android 构建、单元与 lint | ARM64 Release、x86_64 Debug 构建通过；单元 15 通过、0 失败/跳过；lint 0 errors / 5 warnings |
| 完整资源 | 10204 文件 / 617434122 bytes，10246 项素材引用无缺失；ZIP SHA256=`2de40063d20a0c597910e9d0da26cc9b6d0eea456ca345a324b2412310def22c` |
| API36 / 16 KB 离线模拟器 | 清数据断网首次解压、实际昵称进入大厅、WebSocket 与 Activity 销毁/重建通过；app3556 / Node4719 不变，uptime7→13；未验证该版本完整对局 |
| APK 签名及对齐 | ARM64 APK 653555382 bytes，内部 code100011；长期签名证书一致，签名作业实际验证签名和 ZIP 16 KB 对齐；SHA256=`0d331afc0696c807c5227e7049a487f19692d1b47785ecfcf799e73e7d1efa46`，与 GitHub 候选附件摘要相同 |
| 候选构建输入 | 12 个附件完整，含源码、锁文件、运行时输入和签名/摘要记录；正式发布时保留为 `inputs-android-v0.2.1-100011` 草稿 |
| 正式发布 | [发布工作流](https://github.com/L-xuanxiao/Stronghold-Protocol/actions/runs/37640478089)通过：重新核对候选实际签名、包名、版本和校验值；公开后唯一 APK 附件摘要一致。北京时间 2026-10-07 22:54 发布，`latest` 指向本版；公开源码标签含实际使用的 v0.2.1 锁文件，不重新构建 APK |

本轮报告保存在忽略目录 `mobile/build/qa/update-20261007-cloud/`，构建日志为 `mobile/build/qa/update-20261007-build.log`，签名与资源元数据为 `mobile/build/qa/update-20261007-candidate/`；公开元数据和发布核验日志分别为 `mobile/build/qa/update-20261007-published.json`、`mobile/build/qa/update-20261007-publish.log`。正式 Release 的正文与已整理说明一致，12 个构建输入完整保留在备份草稿。采用已有云端发布核验，不重复本地完整测试或新增设备测试。剩余真机对局、覆盖升级、双设备、Doze、网络切换和 API24 兼容性仍待验证。

## 已执行

| 检查 | 结果 | 范围与证据 |
| --- | --- | --- |
| 锁定源码的云端测试 | 3458 通过，11 跳过，0 失败 | [首轮 CI 的已通过源码步骤](https://github.com/L-xuanxiao/Stronghold-Protocol/actions/runs/37192230235)；Windows 负载下严格性能项曾失败，独占复测通过 0.341 ms/tick，原阈值 0.5 未变 |
| 新 v0.1.3 源码云端测试 | 3611 通过，10 跳过，0 失败 | [成功候选全流程](https://github.com/L-xuanxiao/Stronghold-Protocol/actions/runs/37249560850)，严格使用上述新标签和提交 |
| 原有 CI | 最终构建提交四组全部通过 | [Windows/Linux × Node22/24](https://github.com/L-xuanxiao/Stronghold-Protocol/actions/runs/37252774884) |
| 打包、更新、入口与发布门禁 | 最新本地和云端均 20 通过、0 跳过、0 失败 | `node --test test/mobile*.test.js`；含损坏 SHA/归档、目录逃逸、源目录隔离、签名/版本回退、旧长版本文字和备份草稿递增序号负向检查。首轮云端仅 wrapper 无缓存探针跳过，其后真实构建通过 |
| Android 单元测试 | Release/Debug 各 15 通过 | 解压完整性、非法路径/符号链接、坏更新保留旧目录、历史目录清理、强杀遗留 stage、偏好备份与数据资源策略 |
| Android lint | 0 errors / 5 warnings | 未添加 baseline；警告为横屏 API36、API 建议、中文字符串和固定构建版本提示 |
| 官方素材与字体 | 通过 | 5995 项原素材引用完整；字体固定官方提交与 SHA256，含 OFL；原 NOTICE.md 字节一致 |
| 原生组件 | 两 ABI 静态检查及各自设备运行通过 | Node 24.18.0、依赖闭包、文件 SHA256 与 PT_LOAD 的 16 KB 对齐；ARM64 真机运行，x86_64 在 16 KB 模拟器运行；真机实际为 4 KB 页 |
| 本地 v0.1.2 APK 构建与签名 | 通过 | ARM64 APK 429663926 bytes，实际包名/versionCode/版本名、证书、签名、zipalign 与校验值均验证 |
| v0.1.3 资源准备 | 通过 | 5799 文件 / 394722698 bytes，5995 项素材引用无缺失；资源 ZIP SHA256=`4b36ab57e926bed679fb91fdb8a66b80d680b22f88018cec77b62b088725214b` |
| v0.1.3 云端构建、签名与草稿 | 通过 | ARM64 APK 429819574 bytes，code100006；下载后再次验证实际签名/包名/版本、min24/target36、仅 ARM64、ZIP 16 KB 对齐和 SHA256=`cb546ff035efd81a61b510237519e60c077ab1617be7fd7358fba2a5c51eef23`；草稿共 12 个附件，含源码、锁文件、版本记录及运行时输入备份 |
| v0.1.3 云端 16 KB 离线启动与重建 | 通过 | API36 / PAGE_SIZE=16384；清数据断网准备资源、实际昵称进大厅、Activity 销毁/重建；app4012 / Node5087 不变，uptime6→10，sockets=1。`mobile/build/qa/cloud/build/qa/smoke.json`；不代表该版本真机完整对局通过 |
| 最终简洁版本包构建与模拟器 | 通过 | [新构建](https://github.com/L-xuanxiao/Stronghold-Protocol/actions/runs/37252774947)：上游 3611 通过/10 跳过、工具 20 通过、单元 15 通过、lint 0 errors/5 warnings；API36/PAGE_SIZE16384 清数据离线启动、实际进大厅和重建通过，app3937/Node4441 不变，uptime7→11。`mobile/build/qa/cloud-final/build/qa/smoke.json` |
| 正式 APK 显示、签名与附件 | 通过 | [发布作业](https://github.com/L-xuanxiao/Stronghold-Protocol/actions/runs/37253812838)公开前验证签名与实际 manifest，公开后断言唯一 APK 和相同摘要；下载后再次验证包名、versionName=0.1.3、内部code100007、min24/target36、ARM64、16 KB ZIP 对齐及长期证书；429819574 bytes，SHA256=`c939838a375aeaf62593d7ad63ebe00773f99fffa8ded38b2577c4121835e486` |
| 完整构建输入保留 | 通过 | 原候选改为 `inputs-android-v0.1.3-100007` 草稿，实际 12 个附件完整；公开 Release 仅 1 个 APK。保留源码、锁文件、签名/校验记录和运行时输入 |
| 正式发布后的运行时备份恢复 | 通过 | 实际选中上述备份草稿，运行 `mobile/ci/restore-runtime.mjs` 恢复 21 个输入，skipped/missing 均为空，kitMatchesCurrentLock=true；SHA 锁定与当前运行时一致 |
| 本地 v0.1.2 首次离线启动与界面重建 | 通过 | API36 / PAGE_SIZE=16384；断网清数据首次启动、实际昵称进大厅、Activity 真正销毁/重建；app PID6058、Node PID6135 不变，uptime5→10、sockets=1、昵称保留。`mobile/build/qa/smoke.json` |
| 本地 v0.1.2 覆盖安装与 SAF 备份 | 通过 | 同签名 debug 包覆盖安装，昵称/设置/隐现 S1 调配保留；系统 Downloads 导出、修改再导入后三项逐字一致；正式签名递增 versionCode 覆盖尚未验证 |
| 本地 v0.1.2 离线单人完整对局 | 模拟器一次失败结算闭环通过 | 实际 UI 购买、准备、战斗至第 4 回合 RESULT/eliminated，3 回合通过；未验胜利通关、全部关卡或真机完整结算 |
| 本地 v0.1.2 模型与音频 | 显示及解码通过 | 棋盘/敌人模型实际截图；WebAudio=running，BGM124.8秒与三项音效解码成功；模拟器禁用音频输出 |
| 重复启动与服务器崩溃 | 通过 | 三次 launcher 保持 app4764/node4836；仅杀4836后恢复至5700，app不变、设置保留；原对局不能恢复 |
| 端口占用 | 通过 | 测试监听器占32173且伪造health；应用明确EADDRINUSE，未加载FOREIGN页面、未杀占用者；精确清理后重启成功 |
| 模拟器局域网服务/后台/息屏/通知停止 | 基本流程通过 | 实际前台服务和通知入口；后台息屏 48 秒，Node6432 不变，uptime41→89；当时充电且 deviceidle=ACTIVE，未测试 Doze 或第二台设备加入 |
| iQOO 15 安装与本地服务 | 通过 | Android16 / API36 / ARM64 / PAGE_SIZE=4096；长期签名 code1 首次安装成功，原生服务监听127.0.0.1:32173，Release WebView 调试关闭；首次解压时手机有网 |
| iQOO 15 断网单人和选定模型 | 通过 | 用户手动关闭 Wi-Fi/移动数据后，无默认网络，健康接口与实际对局正常；已看到用户部署干员及所选棋盘/备战席模型；未观察完整结算 |
| iQOO 15 背景音乐与音效 | 用户耳听确认 | 用户回复“已断网，都可以”；该项来自用户确认，不作为自动听音或全部音效验证 |

首次模拟器开机出现的 GMS/System UI 无响应对话框发生在游戏安装前；游戏自身未见 ANR。Windows 软件渲染曾发生宿主 access violation（0xc0000005），host 渲染下完整检查通过。云端前台应用低内存回收通过 4096 MB RAM / 8192 MB 磁盘配置解决，之后旧图形后端仍出现宿主退出。2026-10-05 改用官方维护的 ANGLE 软件后端 `swangle`（[旧 `swiftshader_indirect` 已弃用](https://developer.android.com/studio/run/emulator-acceleration)）后，API36 / 16 KB 全流程通过；宿主固定为实际通过验证的 Ubuntu24.04。旧退出未取得内核堆栈，不将其具体故障机制写为已确认根因。

模拟器实际证据汇总：`mobile/build/qa/manual-validation.json`；真机证据汇总：`mobile/build/qa/physical-validation.json`；首轮候选汇总：`mobile/build/qa/cloud-validation.json`；正式包与发布/备份恢复汇总：`mobile/build/qa/release-validation.json`。原始报告与截图在 Git 忽略的构建目录，真机资料含设备标识和用户昵称，不直接提交或公开。表格记录本次执行结果，报告生成时的历史待验证项由本表后续记录补充。

## 交付与仍待验证

- [x] 云端构建与正式发布完成；公开 Release 仅提供简洁文件名 APK，源码、运行时输入和完整记录保留为构建备份草稿。
- [ ] 真机清数据首次离线解压、完整对局结算、更多模型/动画和关卡。
- [ ] 真机正式签名更高 versionCode 覆盖升级、设置/昵称/调配保留与 SAF 备份恢复。
- [ ] 实际空间不足和解压强杀恢复（已有单元验证，设备故障注入待执行）。
- [ ] 两台设备同 Wi-Fi 联机、房主后台/锁屏、Doze、网络切换、通知停止。
- [ ] Android7/API24 与其他 WebView 版本兼容性。
- [ ] 长期签名密钥离线介质备份。

用户终止真机测试后，上述设备项目不再继续执行。2026-10-05 用户进一步要求隐藏公开文件名和版本文字中的内部序号，并在完成后正式发布且仅提供 APK；新包已完成构建、签名、实际版本核对及正式发布。`Publish Android candidate` 的确认项为审核验证记录并接受未验证项目，不能将其写为全部设备验收通过。完整候选保留为 `inputs-` 构建备份草稿，公开同一份经过签名校验的 APK。当前对局没有跨进程存档，强停或进程死亡会结束对局。
