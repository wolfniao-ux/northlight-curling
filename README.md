[![make.fun · best-curling-game-20261228-2125](https://make.fun/badge/best-curling-game-20261228-2125.svg)](https://make.fun/bounty/best-curling-game-20261228-2125?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)
[![rank](https://make.fun/badge/best-curling-game-20261228-2125/wolfniao-ux/northlight-curling/rank.svg)](https://make.fun/bounty/best-curling-game-20261228-2125/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)
[![reward](https://make.fun/badge/best-curling-game-20261228-2125/wolfniao-ux/northlight-curling/reward.svg)](https://make.fun/bounty/best-curling-game-20261228-2125?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)

# Northlight Curling

《Northlight Curling》是一款单文件浏览器冰壶游戏。直接在浏览器打开 `game/index.html` 即可游玩，无需安装依赖；根目录 `main.ts` 是游戏入口封装。

## 玩法

- 鼠标瞄准：移动鼠标确定投掷方向，按住蓄力后松开投掷冰壶。
- 加旋：按 `←` / `→` 给冰壶加左旋或右旋，影响滑行弧线。
- 扫冰：冰壶滑行时按 `S` 或使用鼠标扫冰，减少摩擦、延长滑行距离。
- 计分：比赛共 4 局（ends），每局按冰壶距圆心位置计分，总分高者胜。
- 重开：按 `R` 重新开始。

## 结构

- `game/index.html` — 完整游戏（单文件）
- `main.ts` — 入口封装
- `LICENSE` — MIT
