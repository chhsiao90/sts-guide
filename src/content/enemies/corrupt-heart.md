---
title: "Corrupt Heart"
zh: "心臟"
kind: boss
act: 4
hp:
  - name: "Corrupt Heart"
    base: "750"
    high: "800"
traits:
  - "Beat of Death：你每出 1 張牌，受到 1 傷害（A19：2）"
  - "Invincible：每回合最多失去 300 生命（A19：200）"
moves:
  - name: "Debilitate"
    effect: "虛弱、易傷、脆弱各 2 層，抽牌堆加入 Burn、Dazed、Slimed、Void、Wound 各 1 張。"
  - name: "Blood Shots"
    effect: "2×12 傷害（A4：2×15）。"
  - name: "Echo"
    effect: "40 傷害（A4：45）。"
  - name: "Buff"
    effect: "清除負力量，獲得 2 力量，並依次數額外獲得：2 層人工製品、Beat of Death +1、Painful Stabs、10 力量、50 力量。"
pattern: "第一回合 Debilitate。之後每 3 回合循環：Blood Shots 和 Echo（順序隨機）、Buff。Buff 出現在第 4、7、10…回合。"
advice: "第一回合和每次 Buff 的回合牠不攻擊；其他回合要能擋 40 以上，以及 12～15 段的連擊。"
wiki: "Corrupt Heart"
---

## 通用打法

- Beat of Death 讓每張牌都要付血，不要出沒用的牌。
- Blood Shots 每一下都吃力量加成，牠的力量越高越致命；降低力量或虛弱非常有用。
- 第 4 次 Buff 之後力量暴增，必須在那之前結束。

## 戰士

- 循環牌組每張牌都要付 Beat of Death 的血，用 Feel No Pain、Rage 的格擋抵銷。
- Invincible 限制每回合傷害，循環轉得再順也不能一回合打完，要準備撐過幾輪攻擊。
- AI 有時留著 Fairy in a Bottle 當保險。

## 獵手

- Piercing Wail 對 Blood Shots 每一下都減 6，第一次 Buff 前幾乎能整段抵銷。之後要先處理人工製品。
- After Image 每張牌給 1 格擋，能抵銷大半的 Beat of Death；沒有它時，小刀會一直扣血。
- 高手平均失血 41，進場前把血補滿。

## 機器人

- 冰球給格擋不用出牌，不會觸發 Beat of Death，先把球放滿再談輸出。
- Blood Shots 段數太多，Buffer 會瞬間用完，留給 Echo。
- 高手平均失血 38、死亡率 13%，進場前把血補滿。

## 觀者

- 第一回合和 Buff 的回合是固定的憤怒窗口，提前進平靜存費。
- Blood Shots 在憤怒中等於每下加倍，一定要退出。
- 心臟有單回合傷害上限，Blasphemy 只能在牠剩餘生命低於上限時用來收尾。
- Talk to the Hand 和 Mental Fortress 可以抵銷 Beat of Death。
