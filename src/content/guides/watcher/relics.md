---
title: 遺物與事件
summary: 開局祝福怎麼選、首領遺物拿什麼，以及高手的事件選擇。
order: 4
---

開局祝福和事件的統計來自 96 場公開的觀者 A20 紀錄，出處見[選牌與升級](../cards/)。括號裡是「選了幾次／出現幾次」，多半只有十幾次，看方向就好。

## 開局祝福（Neow）

- **250 金**：代價是扣血或失去 10% 最大生命時全選（10/10），換詛咒就很少選（1/4）。
- **刪 2 張**：幾乎都選（9/10）。
- **轉化 2 張**：代價是扣血或失去 10% 最大生命時全選（8/8），換詛咒只選過 1 次（1/6）。
- **沒有好的代價選項**：轉化 1 張（9/15）、隨機普通遺物（9/15）、刪 1 張（8/15），其次是 100 金（8/19）。
- **Neow's Lament**（5/20）、**升級 1 張**（3/10）：偶爾選。升級的目標通常就是 Eruption，但第一個火堆也能升。
- **幾乎不選**：3 瓶藥水、隨機稀有牌、三選一的牌、無色牌都是 0 次；加最大生命 27 次只選 1 次；隨機稀有遺物 14 次也只選 1 次。
- **換首領遺物**：90 次換了 22 次（24%），和機器人差不多積極。換了之後贏 11 場（50%），和整體的 54% 看不出差別，所以可以考慮，不是必選。

## 首領遺物：優先拿

- **Violet Lotus**：離開平靜再多 1 費。
- **Runic Pyramid**：手牌不棄，進退牌容易湊齊。
- **Holy Water**：每場開局 3 張 Miracle。
- **Empty Cage**：刪 2 張牌。

## 首領遺物：看情況

- **Cursed Key**：多 1 費，開寶箱會拿詛咒。
- **Fusion Hammer**：多 1 費，不能再升級。關鍵牌升完才拿。
- **Sozu**：多 1 費，不能再拿藥水。
- **Busted Crown**：多 1 費，選牌少 2 張。牌組成形才拿。
- **Coffee Dripper**：多 1 費，不能休息。
- **Calling Bell**：給普通、罕見、稀有遺物各 1 個，外加一張刪不掉的詛咒。沒有優先遺物時的穩定備選。
- **Pandora's Box**：打擊防禦全變隨機牌，波動大。

## 首領遺物：盡量避開

- **Runic Dome**：看不到敵人意圖，憤怒變成賭博。
- **Velvet Choker**：每回合最多 6 張牌。
- **Philosopher's Stone**：敵人加力量，多段攻擊在憤怒中更痛。
- **Snecko Eye**：你的牌多半便宜，費用被打亂常吃虧。

## 事件

| 事件 | 高手的選擇 |
|---|---|
| [Council of Ghosts](../../events/council-of-ghosts/) | 接受 8 次、拒絕 3 次 |
| [Vampires](../../events/vampires/) | 拒絕 14 次、接受 1 次 |
| [Ancient Writing](../../events/ancient-writing/) | 10 次都選 Elegance |
| [Golden Idol](../../events/golden-idol/) | 拿 13 次，都選 Hide；離開 2 次 |
| [Scrap Ooze](../../events/scrap-ooze/) | 8 次摸到遺物、7 次中途放棄或離開 |
| [Living Wall](../../events/living-wall/) | Change 9 次、Forget 8 次、Grow 2 次 |
| [Shining Light](../../events/shining-light/) | 進去 8 次、離開 2 次 |
| [Big Fish](../../events/big-fish/) | Donut 7 次、Banana 6 次 |
| [Mind Bloom](../../events/mind-bloom/) | I am War 13 次、I am Awake 1 次 |
| [Mysterious Sphere](../../events/mysterious-sphere/) | 打開 12 次、離開 5 次 |
| [Masked Bandits](../../events/masked-bandits/) | 13 次都打 |
| [Cursed Tome](../../events/cursed-tome/) | 離開 5 次、讀完 2 次 |
| [Augmenter](../../events/augmenter/) | 10 次都選轉化 2 張 |
| [The Nest](../../events/the-nest/) | 拿錢 5 次、排隊 3 次 |
| [Golden Shrine](../../events/golden-shrine/) | Pray 9 次、Desecrate 1 次 |
| [The Mausoleum](../../events/the-mausoleum/) | 7 次都離開 |

## AI 研究能借用的部分

一代的高勝率 AI 只練過**鐵甲戰士**。下面是它在 A20 的選擇，觀者只能參考，戰士的完整整理見[戰士攻略](../../ironclad/)。

- 符文金字塔評價最高，其次是潘朵拉之盒。
- 開局換王遺物，估計少 7～8 個百分點勝率。
- AI 前兩層火堆休息 34～38%，實況高手全程只有 9%。
- 真人 A20 戰士跳過卡牌獎勵的比例，三層依序是 21%、39%、52%。

資料來源：[Amber Eye](https://8e9f.github.io/amber_eye/)（戰士 AI）、[SpireBench](https://arxiv.org/abs/2610.12596)（真人與大模型比較）。
