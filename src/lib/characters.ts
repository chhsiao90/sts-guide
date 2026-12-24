// 順序與遊戲的選角畫面相同。icon 是 24x24 viewBox 內的 SVG path。
export const characters = [
  {
    id: 'ironclad', name: '戰士', color: '#c8321f',
    icon: 'M12 3l2.5 3v8h-5V6zM7 15h10v2H7zM11 17h2v4h-2z',
    heading: '戰士：把牌組燒薄，再循環剩下的牌', text: '整理自 A20 勝率九成的 AI，循環牌組、選牌、遺物與事件。',
  },
  {
    id: 'silent', name: '獵手', color: '#2f7d3a',
    icon: 'M12 4C13 9 15 13.5 18.5 16.5 16 16 14 17 12 20 10 17 8 16 5.5 16.5 9 13.5 11 9 12 4z',
    heading: '獵手：先抽牌和減傷，再找收尾', text: '統計高手 146 場 A20 紀錄，打法、選牌、遺物與事件。',
  },
  {
    id: 'defect', name: '機器人', color: '#1c7fc0',
    icon: 'M13.5 3L6 13.5h5L9.5 21 18 10h-5.5z',
    heading: '機器人：用冰球穩住，再疊 Focus', text: '統計高手 146 場 A20 紀錄，打法、選牌、遺物與事件。',
  },
  {
    id: 'watcher', name: '觀者', color: '#7d42b8',
    icon: 'M3 12Q12 3 21 12 12 21 3 12zM12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 1 0 0-7z',
    heading: '觀者：先確定退得出來，再進憤怒', text: '節奏、選牌、能力牌、遺物與事件、第二層菁英。',
  },
];
