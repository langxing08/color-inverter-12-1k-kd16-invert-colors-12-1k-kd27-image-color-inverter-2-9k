# Site memory

<!-- site-memory/1 -->

What this site's agents (the engineer, its repairs, the designer and the maker) decided and learned, so a mistake fixed once stays fixed.
Every build, repair and design run reads it first. It is your file: edit, add or delete any line, and add sections of your own.
One line per entry: `- date · what — why: reason (from where)`.
An owner decision that relays your words reads `- date · intent — owner's words: "…" — examples, not rules: … — why: …`: your words kept verbatim, the intent in one sentence, and what you named only as an example.

## Owner decisions
_(none yet)_

## Never do
_(none yet)_

## Product decisions
- 2026-12-25 · 首页 how-it-works 的 .ci-pairs 图位现在渲染真实位图 /images/invert-pairs.png（<picture> AVIF/WebP via imageDerivatives），site-config.json 的 assetPlan 条目已恢复；旧的"位图不渲染、改画 SVG"做法已撤销。 — why: 平台 post-launch A22 判定 planned-media-not-rendered：assetPlan 绑定了该图但页面 markup 未引用。改为渲染位图（替换原 SVG，色板对照事实仍只画一次），使 assetPlan 与 markup 一致。 (from run_f54c7915-202)

## Open issues
_(none yet)_

## Lessons
- 2026-12-25 · 首页不再渲染 /images/invert-pairs.png（文件留在 public/，assetPlan 条目已撤）：色板对照事实只由 how-it-works 的页内 SVG SwatchPairs 绘制一次，配合 P38/记忆中"工具示例不进 asset_plan"的约束。 — why: 首屏长度治理（1440px 5465→4896px）与"每个事实只说一次"要求：同一色板对照曾被画了三次（SVG、位图、why-here 旁注）。 (from run_65188160-fad)
- 2026-12-24 · 本站示例结果图不进 asset_plan：工具的成功态样例由页内代码 SVG 绘制，图片槽仅 /images/invert-pairs.png（how-it-works 装饰图，ai-generated-original 单链）。 — why: P39 要求工具真实输出不作静态图；首次渲染即因引用无 asset_plan 条目的路径被打回。 (from run_041bda7c-e7b-design)
