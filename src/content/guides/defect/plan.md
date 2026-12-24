---
title: 高手怎麼玩機器人
summary: 先用冰球穩住防禦，再補 Focus、費用和收尾。附火堆、鑰匙與常見死法。
order: 1
---

這幾篇統計自三組公開的 A20 實戰紀錄，共 146 場，其中 77 場打贏心臟（53%）。來源是 [Slay-the-Spire-data](https://github.com/MaT1g3R/Slay-the-Spire-data)：vmService 的四角色輪替 50 場、cheg0 的輪替 46 場，以及檔案庫沒註明玩家的機器人專場 50 場。

**數字**是高手的實際選擇；**建議**是照數字和牌面效果推出來的，沒有另外驗證。三組樣本都不大，差幾個百分點不用在意。

## 核心：冰球是地基，不是整副牌

77 場勝場的最終牌組裡：

| 零件 | 有帶的勝場 |
|---|---|
| 冰球：[Coolheaded](https://slaythespire.wiki.gg/wiki/Coolheaded)、[Glacier](https://slaythespire.wiki.gg/wiki/Glacier)、[Cold Snap](https://slaythespire.wiki.gg/wiki/Cold_Snap)、[Chill](https://slaythespire.wiki.gg/wiki/Chill) 任一張 | 100% |
| 其中 Coolheaded | 92% |
| [Hologram](https://slaythespire.wiki.gg/wiki/Hologram) | 88% |
| Focus：[Defragment](https://slaythespire.wiki.gg/wiki/Defragment)、[Biased Cognition](https://slaythespire.wiki.gg/wiki/Biased_Cognition)、[Consume](https://slaythespire.wiki.gg/wiki/Consume) 任一張 | 88% |
| [Echo Form](https://slaythespire.wiki.gg/wiki/Echo_Form) | 55% |
| [Electrodynamics](https://slaythespire.wiki.gg/wiki/Electrodynamics) | 26% |
| [All for One](https://slaythespire.wiki.gg/wiki/All_for_One) | 18% |
| [Claw](https://slaythespire.wiki.gg/wiki/Claw) | 1% |

[pikapost 的攻略](https://pikapost.neocities.org/posts/defect)對這種打法有個好說法：冰球加 Focus 是**框架，不是流派**。冰球原本每回合只給 2 格擋，所以加 1 Focus 就多 50%。防禦不用再花費用後，剩下的牌想怎麼贏都行。

1. **冰球。** Coolheaded 給球又抽牌，Glacier 一張給兩顆。
2. **Focus。** Defragment 最穩。Biased Cognition 先給 4 再每回合掉 1，配 [Core Surge](https://slaythespire.wiki.gg/wiki/Core_Surge) 的 Artifact 可以擋掉減益。
3. **抽牌與費用。** [Skim](https://slaythespire.wiki.gg/wiki/Skim)、[Compile Driver](https://slaythespire.wiki.gg/wiki/Compile_Driver)、Hologram 找牌；[TURBO](https://slaythespire.wiki.gg/wiki/TURBO)、[Aggregate](https://slaythespire.wiki.gg/wiki/Aggregate)、[Charge Battery](https://slaythespire.wiki.gg/wiki/Charge_Battery) 補費用。
4. **收尾。** Echo Form 讓每回合第一張牌打兩次。沒有它時，[Meteor Strike](https://slaythespire.wiki.gg/wiki/Meteor_Strike)、[Sunder](https://slaythespire.wiki.gg/wiki/Sunder)、閃電球或暗球都可以。

## 跟著做的順序

| 階段 | 目標 |
|---|---|
| 第一層前半 | 傷害和冰球一起補：[Doom and Gloom](https://slaythespire.wiki.gg/wiki/Doom_and_Gloom)、Cold Snap、Sunder、[Ball Lightning](https://slaythespire.wiki.gg/wiki/Ball_Lightning)、Coolheaded |
| 第一層後半～第二層 | 看到 Defragment、Glacier、Echo Form 就拿。攻擊夠用就停 |
| 第二層～第三層 | 補抽牌和費用，讓能力牌前幾回合就能上場 |
| 第三層 | 只補明確缺口，其他跳過 |

球位有限，出球牌太多時舊球會被擠掉。要讓球留久一點，補 [Capacitor](https://slaythespire.wiki.gg/wiki/Capacitor) 或 Focus，比再加出球牌好。

## 牌組不用很薄

勝場的最終牌組中位數是 37 張，中間一半落在 33～39 張。平均只剩 1 張打擊、2.1 張防禦、0.5 張 [Zap](https://slaythespire.wiki.gg/wiki/Zap)，起始牌刪得比獵手勤。[Dualcast](https://slaythespire.wiki.gg/wiki/Dualcast) 則多半留著。

## 火堆：多半升級

| | 第一層 | 第二層 | 第三層 | 第四層 |
|---|---|---|---|---|
| 休息 | 19% | 22% | 10% | 18% |
| 升級 | 81% | 73% | 53% | 77% |
| 拿紅鑰匙 | 0% | 2% | 33% | — |

機器人很多牌升級後差很多，該升哪些見[選牌與升級](../cards/)。

## 鑰匙與菁英

- 勝場有 92% 把**紅鑰匙**留到第三層才拿，前兩層的火堆都用來升級。
- **藍鑰匙** 69% 在第三層拿。**綠鑰匙**比較分散：第一層 26%、第二層 23%、第三層 51%。
- 勝場平均第一層打 2.4 隻菁英，第二層 2.3 隻，第三層 2.7 隻。

## 最容易死在哪

69 場敗場裡，23% 死在第一層，39% 死在第二層，17% 打到第四層才輸。

| 戰鬥 | 遭遇 | 死亡率 | 平均失血 |
|---|---|---|---|
| [Bronze Automaton](../../enemies/bronze-automaton/) | 39 | 18% | 19.2 |
| [Corrupt Heart](../../enemies/corrupt-heart/) | 87 | 13% | 38.2 |
| [The Champ](../../enemies/the-champ/) | 29 | 7% | 14.3 |
| [Slavers](../../enemies/slavers/) | 99 | 6% | 18.2 |
| [Awakened One](../../enemies/awakened-one/) | 69 | 6% | 14.8 |
| [Gremlin Nob](../../enemies/gremlin-nob/) | 121 | 5% | 16.5 |
| [Book of Stabbing](../../enemies/book-of-stabbing/) | 81 | 5% | 16.4 |

- Bronze Automaton 的 HYPER BEAM 是單次大傷害，進第二層 Boss 前先確認有辦法一回合疊出高格擋，或用 [Buffer](https://slaythespire.wiki.gg/wiki/Buffer) 擋掉。
- Gremlin Nob 會因為你打技能牌加力量，偏偏機器人的防禦多半是技能牌。第一層要留幾張能直接打的攻擊。
- Awakened One 第一階段會因為你打能力牌加力量，只上最關鍵的那幾張。
- 每個 Boss 只有幾十次遭遇，死亡率看個大概就好。
