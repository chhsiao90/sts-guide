---
title: AI 怎麼玩戰士
summary: 用消耗把牌組變薄，再循環便宜的抽牌與攻擊。附火堆、鑰匙，和不要學的地方。
order: 1
---

[Amber Eye](https://8e9f.github.io/amber_eye/) 是自我對弈約 1380 萬場練出來的 AI，只玩鐵甲戰士 A20，要打到心臟才算贏。公開的 100 場裡贏了 90 場，最長 19 連勝。

這幾篇把它的統計整理成打法。**數字**是 AI 的選擇；**建議**是照數字和牌面效果推出來的，沒有另外驗證。

## 核心：把牌組燒薄，循環剩下的牌

AI 後期幾乎都想做成同一種牌組，分三步：

1. **燒掉廢牌。** 用 [Second Wind](https://slaythespire.wiki.gg/wiki/Second_Wind)、[Burning Pact](https://slaythespire.wiki.gg/wiki/Burning_Pact)、[Fiend Fire](https://slaythespire.wiki.gg/wiki/Fiend_Fire)、[Sever Soul](https://slaythespire.wiki.gg/wiki/Sever_Soul)、[Havoc](https://slaythespire.wiki.gg/wiki/Havoc)、[Corruption](https://slaythespire.wiki.gg/wiki/Corruption) 在戰鬥中消耗打擊、防禦和狀態牌。
2. **讓消耗有回報。** [Feel No Pain](https://slaythespire.wiki.gg/wiki/Feel_No_Pain) 每消耗一張得 3 格擋（升級 4），[Dark Embrace](https://slaythespire.wiki.gg/wiki/Dark_Embrace) 每消耗一張抽 1 張。兩張都在場，燒牌就同時是防禦和抽牌。
3. **循環剩下的牌。** 牌組只剩幾張時，每回合都能把它們再打一遍：[Pommel Strike](https://slaythespire.wiki.gg/wiki/Pommel_Strike) 和 [Shrug It Off](https://slaythespire.wiki.gg/wiki/Shrug_It_Off) 補抽牌，[Rage](https://slaythespire.wiki.gg/wiki/Rage) 讓每次攻擊得 3 格擋（升級 5），[Dropkick](https://slaythespire.wiki.gg/wiki/Dropkick) 對易傷的敵人會退 1 費並抽 1 張。

最小的例子：抽牌堆和棄牌堆都空了，手上只剩兩張 Dropkick，敵人有易傷。兩張會互相抽回來，費用也不會減少，可以一直打。

## 跟著做的順序

| 階段 | 目標 |
|---|---|
| 第一層前半 | 先拿能打的牌活下來：[Carnage](https://slaythespire.wiki.gg/wiki/Carnage)、[Pommel Strike](https://slaythespire.wiki.gg/wiki/Pommel_Strike)、[Uppercut](https://slaythespire.wiki.gg/wiki/Uppercut)。看到 [Shockwave](https://slaythespire.wiki.gg/wiki/Shockwave)、[Battle Trance](https://slaythespire.wiki.gg/wiki/Battle_Trance) 直接拿 |
| 第一層後半～第二層 | 湊消耗零件：1～2 張燒牌的牌，加上 [Feel No Pain](https://slaythespire.wiki.gg/wiki/Feel_No_Pain) 或 [Dark Embrace](https://slaythespire.wiki.gg/wiki/Dark_Embrace) |
| 第二層～第三層 | 商店和事件持續刪牌，補抽牌和費用。不是零件的牌就跳過 |
| 第四層前 | 確認循環轉得起來，留著 Fairy in a Bottle 當保險 |

AI 比這張表更貪：它會在第 1 樓就拿 Dark Embrace，或在第一層商店先買 The Abacus。早拿的代價是前幾場更難打，血量吃緊時不要跟。

湊不到消耗零件時不要硬做。AI 也會改走 Snecko Eye、疊力量或 [Barricade](https://slaythespire.wiki.gg/wiki/Barricade)。

## 火堆：AI 比真人高手更常休息

| | 第一層 | 第二層 | 第三層 | 第四層 |
|---|---|---|---|---|
| 休息 | 34% | 38% | 21% | 20% |
| 升級 | 57% | 35% | 60% | 73% |
| 拿紅鑰匙 | 5% | 23% | 10% | — |

對照 [SpireBench](https://arxiv.org/abs/2610.12596) 的真人紀錄：四位實況高手只在 9% 的火堆休息，一般 A20 戰士玩家是 23%。

AI 休息多，可能是因為它戰鬥中常白白掉血，也可能是它只看重少數幾張升級。所以別把 38% 當目標，比較值得學的是它的判斷方式：**關鍵牌還沒升就升級，都升完了才放心休息。** 該升哪些見[選牌與升級](../cards/)。

## 鑰匙：早點拿

| 鑰匙 | 第一層 | 第二層 | 第三層 | 沒拿到 |
|---|---|---|---|---|
| 紅（火堆） | 14% | 59% | 19% | 8% |
| 綠（菁英） | 31% | 18% | 44% | 7% |
| 藍（寶箱） | 6% | 51% | 35% | 8% |

AI 有七成以上的場次在進第三層前就拿了紅鑰匙，比多數玩家早。原作者認為這對勝率影響不大，所以只要記得別拖到第三層最後一個火堆才想起來。

## 不要學的地方

- **戰鬥操作。** 原作者說它的出牌「通常很糟」，會無故掉血、浪費傷害和藥水。第 51 場就把很強的局面在心臟戰打輸了。
- **亂喝藥水。** 它常買了藥水，下一層就丟掉。
- **在 [Dead Adventurer](../../events/dead-adventurer/) 硬搜。** 遇到 Lagavulin 的死亡率約 4.3%，是所有戰鬥最高，原作者認為這可能是它的盲點。

換句話說，值得參考的是選牌、遺物和路線，每回合怎麼出牌還是靠自己算。
