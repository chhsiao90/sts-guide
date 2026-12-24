---
title: 高手怎麼玩獵手
summary: 不押毒或小刀，先用抽牌和減傷撐住，再補一個收尾。附火堆、鑰匙與常見死法。
order: 1
---

這幾篇統計自三組公開的 A20 實戰紀錄，共 146 場，其中 68 場打贏心臟（47%）。來源是 [Slay-the-Spire-data](https://github.com/MaT1g3R/Slay-the-Spire-data)：vmService 的四角色輪替 50 場、cheg0 的輪替 46 場，以及檔案庫沒註明玩家的獵手專場 50 場。

**數字**是高手的實際選擇；**建議**是照數字和牌面效果推出來的，沒有另外驗證。三組樣本都不大，差幾個百分點不用在意。

## 核心：先活下來，再想怎麼贏

一般攻略常把獵手分成毒和小刀兩派。這批紀錄不太一樣，68 場勝場的最終牌組裡：

| 零件 | 有帶的勝場 |
|---|---|
| [Acrobatics](https://slaythespire.wiki.gg/wiki/Acrobatics) 或 [Backflip](https://slaythespire.wiki.gg/wiki/Backflip) | 99% |
| [Piercing Wail](https://slaythespire.wiki.gg/wiki/Piercing_Wail) 或 [Malaise](https://slaythespire.wiki.gg/wiki/Malaise) | 93% |
| [Footwork](https://slaythespire.wiki.gg/wiki/Footwork) 或 [Wraith Form](https://slaythespire.wiki.gg/wiki/Wraith_Form) | 84% |
| [Tactician](https://slaythespire.wiki.gg/wiki/Tactician) 或 [Reflex](https://slaythespire.wiki.gg/wiki/Reflex) | 57% |
| [Catalyst](https://slaythespire.wiki.gg/wiki/Catalyst) | 37% |
| [Accuracy](https://slaythespire.wiki.gg/wiki/Accuracy) | 19% |

幾乎每場都有的是抽牌和減傷，毒和小刀的核心牌反而不是必備。組牌順序可以照這樣想：

1. **抽牌與過濾。** Acrobatics、Backflip、[Calculated Gamble](https://slaythespire.wiki.gg/wiki/Calculated_Gamble) 讓你每回合都找得到需要的牌。
2. **壓低敵人傷害。** Piercing Wail 讓全體敵人本回合少 6 力量（升級 8），多段攻擊減最多。Malaise 是永久減力量，留給 Boss。
3. **長期防禦。** Footwork 加敏捷，Wraith Form 給 2 回合無實體（升級 3）。
4. **收尾。** 毒、小刀、[Phantasmal Killer](https://slaythespire.wiki.gg/wiki/Phantasmal_Killer) 配大攻擊都可以，看牌給什麼。

## 跟著做的順序

| 階段 | 目標 |
|---|---|
| 第一層前半 | 補能直接用的傷害：[Backstab](https://slaythespire.wiki.gg/wiki/Backstab)、[Blade Dance](https://slaythespire.wiki.gg/wiki/Blade_Dance)、[Dagger Spray](https://slaythespire.wiki.gg/wiki/Dagger_Spray)、[Predator](https://slaythespire.wiki.gg/wiki/Predator)、[Dagger Throw](https://slaythespire.wiki.gg/wiki/Dagger_Throw) |
| 第一層後半～第二層 | 傷害夠了就停，改拿抽牌、Piercing Wail、[Leg Sweep](https://slaythespire.wiki.gg/wiki/Leg_Sweep) |
| 第二層～第三層 | 找收尾和強力稀有牌：Wraith Form、[After Image](https://slaythespire.wiki.gg/wiki/After_Image)、[Nightmare](https://slaythespire.wiki.gg/wiki/Nightmare) |
| 第三層 | 抽牌夠多後，Tactician、Reflex 才開始划算。其他多半跳過 |

## 牌組不用很薄

勝場的最終牌組中位數是 38 張，中間一半落在 34～41 張，和[戰士 AI](../../ironclad/loop/) 把牌組燒薄的打法完全不同。平均還留著 1.6 張打擊和 3 張防禦。抽牌夠多時，多幾張有用的牌不會拖慢你。

## 火堆：多半升級

| | 第一層 | 第二層 | 第三層 | 第四層 |
|---|---|---|---|---|
| 休息 | 21% | 23% | 14% | 24% |
| 升級 | 78% | 73% | 45% | 68% |
| 拿紅鑰匙 | 0% | 2% | 34% | — |

該升哪些見[選牌與升級](../cards/)。

## 鑰匙與菁英

- 勝場有 94% 把**紅鑰匙**留到第三層才拿，前兩層的火堆都用來升級。
- **藍鑰匙** 71%、**綠鑰匙** 59% 也在第三層拿。留得晚，就要先看好路線上還有火堆和寶箱。
- 勝場平均第一層打 2.2 隻菁英，第二層 2.7 隻，第三層 2.6 隻。獵手血少，但高手沒有因此全部繞開。

## 最容易死在哪

78 場敗場裡，33% 死在第一層，37% 死在第二層，打到第四層才輸的只有 9%。

| 戰鬥 | 遭遇 | 死亡率 | 平均失血 |
|---|---|---|---|
| [The Collector](../../enemies/the-collector/) | 26 | 15% | 17.6 |
| [The Champ](../../enemies/the-champ/) | 39 | 13% | 17.9 |
| [Hexaghost](../../enemies/hexaghost/) | 58 | 12% | 16.4 |
| [The Guardian](../../enemies/the-guardian/) | 36 | 11% | 16.8 |
| [Corrupt Heart](../../enemies/corrupt-heart/) | 75 | 9% | 41.4 |
| [Time Eater](../../enemies/time-eater/) | 55 | 9% | 19.4 |
| [Book of Stabbing](../../enemies/book-of-stabbing/) | 89 | 6% | 11.4 |
| [Gremlin Nob](../../enemies/gremlin-nob/) | 104 | 4% | 13.6 |

- 難關在前兩層的 Boss，那時長期防禦還沒成形。
- 心臟平均要失去 41 血，進第四層前盡量把血補滿。
- 每個 Boss 只有幾十次遭遇，死亡率看個大概就好。

## 其他玩法

想玩少見的組合，巴哈姆特有一篇[「刺蝟流」A20 碎心心得](https://forum.gamer.com.tw/C.php?bsn=33661&snA=544)：兩張 [Caltrops](https://slaythespire.wiki.gg/wiki/Caltrops) 反傷、[Noxious Fumes](https://slaythespire.wiki.gg/wiki/Noxious_Fumes) 補傷害、兩張 [Blur](https://slaythespire.wiki.gg/wiki/Blur) 保留格擋。作者自己也說傷害來得慢，菁英和群體戰很吃力。上面的紀錄裡，Caltrops 只有 5% 的選取率。
