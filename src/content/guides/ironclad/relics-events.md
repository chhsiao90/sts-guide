---
title: 遺物、商店與事件
summary: 開局祝福、首領遺物、商店先買什麼、事件怎麼選，以及最容易死在哪。
order: 3
---

**價值**的算法見[選牌與升級](../cards/)：比次佳選項多幾個百分點勝率。數值由 [Amber Eye](https://8e9f.github.io/amber_eye/#tier-lists) 的圖表換算，會有些微誤差。

## 開局祝福（Neow）：先看帶代價的選項

| 祝福 | 失去 10% 最大生命 | 受到 30% 生命傷害 | 其他代價 |
|---|---|---|---|
| 250 金 | 4.3 | 3.9 | 詛咒 2.2 |
| 轉化 2 張牌 | 3.1 | 2.9 | 失去金幣 2.2、詛咒 0.5 |
| 隨機稀有遺物 | 1.7 | 1.2 | 失去金幣 1.0、詛咒 0.3 |
| 刪除 2 張牌 | 1.2 | 0.6 | 失去金幣 0.3 |

- 250 金或轉化 2 張牌，AI 幾乎每次都選，只有「轉化 2 張換詛咒」掉到 41%。
- 沒有好的代價選項時，拿隨機普通遺物（1.7）或 100 金（1.0）。
- **不要換首領遺物。** AI 從來不換，估計平均少 7～8 個百分點勝率。
- 選稀有無色牌、加 20% 最大生命，AI 也幾乎不拿。

### 真人高手怎麼選

對照 147 場公開的真人 A20 戰士紀錄（83 場打贏心臟，56%）：vmService 50 場、cheg0 46 場、panacea108 51 場，來源是 [Slay-the-Spire-data](https://github.com/MaT1g3R/Slay-the-Spire-data)。括號裡是「選了幾次／出現幾次」。

- **250 金**：不管什麼代價幾乎都選（13/15），和 AI 一致。
- **轉化 2 張**：失去 10% 最大生命（8/8）或失去金幣（7/9）時選，換詛咒就不選（0/6）。
- **隨機稀有遺物**：代價是失去 10% 最大生命時全選（10/10），比 AI 積極。
- **沒有好的代價選項**：隨機普通遺物（17/25）或 100 金（22/39）。
- **換首領遺物**：143 次只換了 5 次，也和 AI 一致。

## 首領遺物：Runic Pyramid 遠遠領先

| 遺物 | 價值 | 選取率 |
|---|---|---|
| Runic Pyramid | 9.5 | 92% |
| Pandora's Box | 5.5 | 72% |
| Runic Cube | 3.7 | 72% |
| Snecko Eye | 3.7 | 43% |
| Coffee Dripper | 3.0 | 71% |
| Astrolabe | 2.8 | 54% |
| Fusion Hammer | 1.8 | 44% |

- Runic Pyramid 讓手牌留到湊齊，是整場影響最大的一次選擇。
- Runic Cube 每次失血抽 1 張，和 [Offering](https://slaythespire.wiki.gg/wiki/Offering)、[Bloodletting](https://slaythespire.wiki.gg/wiki/Bloodletting) 這類自傷牌很合，AI 第一層打完就願意拿。
- **不一定要拿加費用的遺物。** 100 場裡有 31 場完全沒有。便宜的循環牌組比較缺抽牌，不缺費用。
- Velvet Choker、Busted Crown、Ectoplasm、Sacred Bark、Black Blood 幾乎不拿。每回合最多 6 張牌的 Velvet Choker 直接卡死循環。

## 商店：刪牌和零件優先

| 類別 | 買得最勤的（出現時的購買率） |
|---|---|
| 遺物 | The Abacus 70%、Membership Card 65%、Centennial Puzzle 64%、Toolbox 60%、Bag of Preparation 59%、Frozen Eye 57% |
| 牌 | [Feel No Pain](https://slaythespire.wiki.gg/wiki/Feel_No_Pain) 66%、[Dark Embrace](https://slaythespire.wiki.gg/wiki/Dark_Embrace) 53%、[Second Wind](https://slaythespire.wiki.gg/wiki/Second_Wind) 50%、[Shockwave](https://slaythespire.wiki.gg/wiki/Shockwave) 48%、[Offering](https://slaythespire.wiki.gg/wiki/Offering) 48% |
| 無色牌 | [Apotheosis](https://slaythespire.wiki.gg/wiki/Apotheosis) 46%、[Panic Button](https://slaythespire.wiki.gg/wiki/Panic_Button) 19%、[Flash of Steel](https://slaythespire.wiki.gg/wiki/Flash_of_Steel) 18% |
| 藥水 | Fairy in a Bottle 85%、Power Potion 44%、Skill Potion 36% |
| 刪牌 | 54%，第一層就願意買 |

- The Abacus 每次洗牌得 6 格擋。牌組越薄洗得越勤，常成為循環牌組的主要防禦。
- Fairy in a Bottle 死亡時自動回復 30% 最大生命，看到就買。AI 自己不太會用藥水，可能因此高估它，但它當心臟戰的保險確實好用。

一般遺物裡，Pocketwatch（7.4）最高：一回合只出 3 張以內，下回合多抽 3 張。Bottled Flame（0.3）最低，八成直接跳過。

## 事件：能刪牌就刪牌

| 事件 | AI 的選擇 |
|---|---|
| [Scrap Ooze](../../events/scrap-ooze/) | 約 96% 伸手，多半至少 3～4 次，看血量決定何時停 |
| [Shining Light](../../events/shining-light/) | 從不進去 |
| [Living Wall](../../events/living-wall/) | Change 70%、Forget 26%、Grow 4% |
| [Big Fish](../../events/big-fish/) | Donut 76%、Banana 21%、Box 2% |
| [Golden Idol](../../events/golden-idol/) | 拿 48%、離開 52%。拿了之後 72% 選 Hide |
| [The Cleric](../../events/the-cleric/) | 錢夠時 73% 刪牌 |
| [Cursed Tome](../../events/cursed-tome/) | 79% 讀，而且讀到底。三本書的價值都超過 8 |
| [Ancient Writing](../../events/ancient-writing/) | 幾乎都選 Elegance 刪牌，不選全部升級 |
| [Masked Bandits](../../events/masked-bandits/) | 95% 開打 |
| [Council of Ghosts](../../events/council-of-ghosts/) | 98% 拒絕 |
| [Vampires](../../events/vampires/) | 沒有 Blood Vial 可換時，98% 拒絕 |
| [Mysterious Sphere](../../events/mysterious-sphere/) | 打開 56%、離開 44% |
| [Mind Bloom](../../events/mind-bloom/) | I am War 75～87%，從不選 I am Awake |

共通的原則是：刪牌和轉化優先於升級基礎牌，局面已經很好時不多冒險。Ancient Writing 是和一般看法差最多的一個。多數玩家認為全部升級很強，打擊、防禦會留在牌組裡時，仍然可以選它。

### 真人高手和 AI 不同的地方

樣本是上面那 147 場真人紀錄，每個事件只有十幾到三十幾次，看方向就好。

| 事件 | 真人高手的選擇 |
|---|---|
| [Council of Ghosts](../../events/council-of-ghosts/) | 接受 12 次、拒絕 5 次 |
| [Ancient Writing](../../events/ancient-writing/) | Simplicity 13 次、Elegance 6 次 |
| [Shining Light](../../events/shining-light/) | 進去 18 次、離開 4 次 |
| [Living Wall](../../events/living-wall/) | Grow 12 次、Change 5 次 |
| [Golden Idol](../../events/golden-idol/) | 25 次都拿，23 次選 Hide |
| [Mysterious Sphere](../../events/mysterious-sphere/) | 35 次都開 |
| [Vampires](../../events/vampires/) | 拒絕 8 次、接受 6 次 |
| [Scrap Ooze](../../events/scrap-ooze/) | 23 次有 16 次摸到遺物才走 |
| [Mind Bloom](../../events/mind-bloom/) | I am War 20 次、I am Rich 4 次、其他 2 次 |
| [Golden Shrine](../../events/golden-shrine/) | Desecrate 10 次、Pray 2 次 |
| [Ominous Forge](../../events/ominous-forge/) | Rummage 7 次、Forge 4 次 |
| [The Mausoleum](../../events/the-mausoleum/) | 打開 11 次、離開 13 次 |

Cursed Tome 的價值沒有扣掉讀書失去的血，實際沒有表面上那麼高。

## 最容易死在哪

| 戰鬥 | 死亡率 | 平均失血 |
|---|---|---|
| Dead Adventurer 的 Lagavulin | 4.3% | 19.8 |
| [Hexaghost](../../enemies/hexaghost/) | 3.0% | 21.6 |
| [Corrupt Heart](../../enemies/corrupt-heart/) | 2.7% | 10.6 |
| [The Collector](../../enemies/the-collector/) | 2.5% | 15.5 |
| [Bronze Automaton](../../enemies/bronze-automaton/) | 1.9% | 17.0 |
| [Slime Boss](../../enemies/slime-boss/) | 1.5% | 18.1 |
| [The Champ](../../enemies/the-champ/) | 1.3% | 11.9 |
| [Slavers](../../enemies/slavers/) | 1.3% | 11.4 |
| [The Guardian](../../enemies/the-guardian/) | 1.1% | 26.0 |

失血是淨值，已經算進 Burning Blood 和 [Reaper](https://slaythespire.wiki.gg/wiki/Reaper) 的回復。

- 危險集中在前兩層的 Boss，那時引擎還沒成形。第一層 Boss 平均要失去 18～26 血，**進場前先把血量和過渡傷害準備好**。
- 第三層 Boss 的死亡率都低於 1%，平均幾乎不失血。循環轉起來後，難關只剩心臟。
