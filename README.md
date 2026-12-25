# Boost make.fun's newest posts on X — 操作清单

[![make.fun · boost-x-daily-20261224-2000](https://make.fun/badge/boost-x-daily-20261224-2000.svg)](https://make.fun/bounty/boost-x-daily-20261224-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261224-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261224-2000/Q-zh-cloud/makefun-boost-x/rank.svg)](https://make.fun/bounty/boost-x-daily-20261224-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261224-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261224-2000/Q-zh-cloud/makefun-boost-x/reward.svg)](https://make.fun/bounty/boost-x-daily-20261224-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261224-2000)

- Bounty 页：https://make.fun/bounty/boost-x-daily-20261224-2000
- 奖池：$100 USDC，50 个名额（第 1 名 $20，第 2 名 $11，第 3 名 $7，第 4 名 $5，第 5 名 $3，6–14 名各 $2，15–50 名各 $1）
- 截止：**2026-12-26 04:00（Asia/Shanghai）**，即 2026-12-25 20:00 UTC。提交必须在此之前完成，越早交越好（只有提交之后你的帖子新增的互动计分）。
- 评分：你的帖子（最多 4 条）新增互动之和——like 1 分、repost 2 分、quote 2 分；回复不计分，浏览量只用来打破平局。
- 红线：买量、机器人、自己或协同账号互刷（引用链、互赞群）直接取消资格。只靠真实互动。

## zehui 需要准备的

1. **一个公开 X 账号**（不能是 protected/锁推），能发帖和点赞。帖子和点赞要保留到结果公布。不要把密码给任何人，包括我。
2. **make.fun 账号和 play code**：登录 make.fun 后，你的 play code 在
   `https://make.fun/api/competitions/boost-x-daily-20261224-2000/play-code`
   （登录状态下打开；`?n=1`、`?n=2`、`?n=3` 是另外几个，任意一个都能用）。格式是 `makefun-` 加三个词。把拿到的 code 发我，或自己替换文案里的 `{{PLAY_CODE}}`。
3. **公开 GitHub 仓库**（你自己的账号，仓库要在本轮 bounty 开启之后创建），用来放 `main.ts`、`POSTS.json`、`LICENSE`。
4. **Solana 钱包**：获奖后领 USDC 用；提交时按页面要求签名/绑定。

## 发帖步骤（你亲自在 X 上做）

1. 打开 https://x.com/makefunai ，挑最新 4 条不同的帖子。可选范围是这条帖子（含）之后 @makefunai 发的帖子：
   https://x.com/makefunai/status/2134386836470653401
   （这是规则里标明的帖子池起点；我这边抓不到 X 的最新帖子列表，需要你打开主页确认哪 4 条最新。）
2. 对挑中的每条原帖，先用同一个账号**点赞原帖本身**（没点赞的条目会被拒）。
3. 再对每条原帖做**引用（Quote）或直接回复（Reply）**，一条原帖配你的一条帖子，不要重复。普通转发没有自己的链接，不能交。
4. 帖子文案用 `post-texts.md` 里的 4 条，逐条对应，并把第一句改贴合原帖内容；确认每条都含 `make.fun` 或 `@makefunai`，且含你的 play code。
5. 4 条间隔开发，不要同一分钟连发。
6. 每条发完，用分享按钮复制链接，格式 `https://x.com/<你的handle>/status/<id>`，把 4 条链接发我（或自己填进 `POSTS.json` 的 `posts` 数组）。

## 回填与提交

1. 把 4 条帖子链接填进 `POSTS.json`：`{"posts": ["https://x.com/.../status/...", ...]}`（1–4 条，同一账号）。
2. 本地自检：`MAKEFUN_OUTPUT_DIR=/tmp/boost-x-out node main.ts`，应输出 `POSTS.json ok: 4 post(s) from @<handle>`。
3. 把 `main.ts`、`POSTS.json`、`LICENSE`（和本 README、`post-texts.md`）推到公开 GitHub 仓库，记下 commit 的完整 SHA。
4. 在 bounty 页提交：仓库链接 + commit SHA + AI 会话记录 bundle（提交时我帮你打包）。截止前可重复提交，以最后一次的帖子清单为准。
5. 结果公布前：帖子保持公开、不要删帖、不要取消点赞。

## 还缺什么（截至准备时）

- 你的 X 账号 handle（确认是公开账号）
- 你的 play code
- 你挑的 4 条 @makefunai 原帖（或发完后你自己 4 条帖子的链接）
- 公开 GitHub 仓库（建好后给我链接，我帮你推文件和提交材料）
- Solana 钱包地址（领奖用，提交阶段再给）
