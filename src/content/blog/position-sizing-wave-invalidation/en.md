---
title: "Position Sizing with Elliott Wave Invalidation Levels"
excerpt: Each legal wave count names a hard invalidation price. Place the stop just beyond that line, or beyond the trigger candle when that stop is tighter and still valid, then size the ticket from account risk divided by stop distance.
seoTitle: "Elliott Wave Invalidation Levels and Position Size"
description: Size Elliott Wave trades from invalidation: Wave 2 origin, Wave 4 overlap, Wave 3 length, zigzag and flat stops, then 1% risk, ES $50 and MES $5 point values, 2:1 scale, and trail.
date: 2026-12-29
category: trading
tags: [position-sizing, invalidation, risk, stop-loss, es, mes]
practice: ch7
---

A wave label is not a position size. The count tells you where the idea is dead. The stop sits just beyond that death price, or just beyond the trigger candle when that candle is tighter and still on the legal side of the invalidation. Size is then arithmetic: account risk in dollars, divided by stop distance in points, divided by the dollar value of one point.

The Elliott Wave DNA curriculum by Wilson Vivas already separates those jobs. Impulse legality lives in [The Three Unbreakable Rules of Elliott Wave Impulse Patterns](/blog/three-unbreakable-impulse-rules). Ticket style, conservative versus aggressive, lives in [Conservative vs. Aggressive Entries: Trading Corrections with Defined Risk](/blog/conservative-vs-aggressive-entries). This article is the money half of the same ticket: invalidation first, stop second, contracts third.

The prices below are a **worked teaching example** on ES and MES. They are not a live call for 29 December 2026, and they are not a forecast. Replace every print with the live pivots on your chart.

:::rules Invalidation, then size
1. Name the hard invalidation of the count you are trading.
2. Place the stop just beyond that line, or beyond the trigger candle if that stop is tighter and still structurally valid.
3. Contracts = (account × risk %) ÷ (stop distance in points × point value). Round down.
:::

## Each count names a death price

Write the invalidation before you write the entry. If you cannot point to the price that kills the label, you do not have a trade. You have a hope.

**Wave 2 holds the origin of Wave 1.** In a bullish impulse, Wave 2 may retrace deeply, often into the DNA 50%–61.8% band, but it must not trade through the start of Wave 1. That origin is the hard floor. A Wave 3 long dies if price later takes it out. In a bearish impulse the same rule is a ceiling: Wave 2 must not trade through the start of Wave 1 to the upside.

**Wave 4 stays out of Wave 1 territory in a standard impulse.** After Wave 3, a bullish Wave 4 low must stay above Wave 1’s high. A bearish Wave 4 high must stay below Wave 1’s low. Overlap is allowed in diagonals, which the lab treats as a separate pattern. If you labeled a plain impulse and Wave 4 enters Wave 1, the count is wrong. Relabel or stand aside. Do not keep a Wave 5 ticket alive through an overlap.

**Wave 3 cannot be the shortest.** Measure Waves 1, 3, and 5. Wave 3 may be shorter than Wave 1 or shorter than Wave 5. It may not be shorter than both. That test is a length rule, not a single tick, but it still kills size. If the motive leg you called Wave 3 finishes shorter than Wave 1, Wave 5 is not allowed to be longer than that Wave 3. A “Wave 3” that never matches Wave 1 is already on probation. Do not add contracts to a middle wave that is failing the length test.

**Corrective entries have their own floors and ceilings.** A Zig-Zag Wave C long after a bearish correction uses the start of Wave A as the DNA stop: if that origin breaks, the 5-3-5 correction idea is gone. Wave B of a Zig-Zag must stay short of the start of Wave A. A Flat is different: Wave B must retrace at least 90% of A (78.6% allowed in Forex). In an Expanded or Running Flat, Wave B may break the start of A, but it must stay within the inverse 161.8% of A. If B travels beyond that inverse 161.8%, the Flat label is dead.

:::callout Invalidation is not a target
The death price tells you when the count is wrong. It does not tell you where to take profit. Targets come from the DNA Fibonacci map and from the 2:1 scale. Mixing the two is how a stop gets parked on a round number “near” the origin.
:::

## Place the stop just beyond the line

Once the invalidation is named, the stop goes **just beyond** it, on the far side of the trade. For a long, that is one tick under the floor. For a short, one tick over the ceiling. The extra tick is there so a print that merely tags the invalidation does not keep you in a count that the rule has already killed. ES and MES ticks are 0.25 points.

The DNA execution chapters also use a trigger candle on the lower timeframe. After the pause is named, wait for the candle that starts the new motive leg. Buy one tick above that candle’s high. Sell one tick below that candle’s low. The initial stop sits one tick beyond the opposite side of the same candle.

Use the **tighter** of those two stops, provided the tighter stop is still structurally valid:

- The trigger-candle stop is valid when it sits between the entry and the hard invalidation. If the candle fails, this ticket is wrong even if the larger origin still holds.
- The structural stop is the backstop. You may not widen the trigger stop out to the origin so the first ticket can survive. You may not place a stop tighter than the trigger candle if that tighter print sits inside ordinary noise and has no structural meaning.
- If the trigger-candle stop would sit **beyond** the hard invalidation, the ticket is illegal. The count would already be dead before the stop filled.

Conservative DNA Wave 3 tickets park the stop at the start of Wave 1, because that is Rule 1. Conservative Wave 5 tickets use 50% of Wave 3 as the trade stop, while the cardinal Wave 4 line remains Wave 1 territory. Zig-Zag Wave C tickets use the start of Wave A. Aggressive tickets may add a second entry. They do not move the invalidation.

## Size from account risk, not from conviction

Pick a fixed account risk. The conservative DNA chapter uses **2%** of equity under $10,000 and **1%** above that. This article uses **1%** so the arithmetic stays visible. The lab is educational. The habit is the same on a live account: decide the percent before the candles print.

```
risk dollars     = account equity × risk %
dollars at risk  = stop distance in points × point value
contracts        = risk dollars ÷ dollars at risk
```

Round **down** to a whole contract. Never round up to “make the trade worth it.” If the result is less than one contract, the ticket is too large for this account at this stop. Switch to the micro contract, reduce nothing else, or skip.

Point values used here:

- **ES** (E-mini S&P 500): **$50 per point**. One tick (0.25) = $12.50.
- **MES** (Micro E-mini S&P 500): **$5 per point**. One tick (0.25) = $1.25.

Ten MES contracts equal one ES contract in dollar exposure. Size in MES when one ES contract would break the 1% cap.

## Worked futures example

Teaching account: **$50,000**. Risk **1%** = **$500**.

The 1H chart has finished a bullish Wave (2) of a larger Wave 3. Wave (1) ran from **5560** to **5640**. Wave (2) held **5560** and printed a low at **5592**. On 5M, the trigger candle has a high of **5600.00** and a low of **5588.00**.

- Entry: buy stop one tick above the trigger high → **5600.25**.
- Trigger-candle stop: one tick below the trigger low → **5587.75**.
- Structural invalidation: Wave (2) must hold **5560**. One tick beyond that floor → **5559.75**.

The trigger stop is tighter: 5600.25 − 5587.75 = **12.50 points**. The structural stop is wider: 5600.25 − 5559.75 = **40.50 points**. The trigger stop sits between entry and 5560, so it is structurally valid. Use **12.50 points**.

**ES at $50 per point**

- Dollars at risk per contract = 12.50 × 50 = **$625**.
- Contracts = 500 ÷ 625 = **0.80**. Round down to **0**.
- One ES contract would risk $625, which is 1.25% of $50,000. That ticket is too large.

**MES at $5 per point**

- Dollars at risk per contract = 12.50 × 5 = **$62.50**.
- Contracts = 500 ÷ 62.50 = **8**.
- Eight MES contracts risk 8 × $62.50 = **$500**, exactly 1%.

If you ignored the trigger candle and parked the stop at the Wave (2) origin, 40.50 points on MES would be 40.50 × 5 = **$202.50** per contract. Then 500 ÷ 202.50 = **2.46**, so **2 MES**. Same count, wider stop, smaller size. That is why the stop distance belongs in the formula. Conviction does not.

:::callout Teaching prices, not a live ticket
5560, 5592, 5600.00, 5588.00, 5600.25, 5587.75, and $50,000 exist so you can check every division. Live ES pivots replace them. Do not copy these numbers into an order.
:::

## First scale at 2:1, then trail the remainder

Once the fill is 5600.25 and the working stop is 5587.75, the first objective is **2:1**:

- Risk = 12.50 points.
- 2:1 distance = 25.00 points.
- First scale = 5600.25 + 25.00 = **5625.25**.

Take a partial at 5625.25. On eight MES contracts, a clean split is four contracts at the 2:1 scale. Trail the remaining four behind newly confirmed pivots: the first 5M higher low after the fill, then the 1H higher low once the new motive leg has printed its own Wave (1) and Wave (2). The trail may move in the trade’s favor. It may not jump back through 5587.75 to “give the trade room.”

The DNA Wave 3 map still sits above the 2:1 scale. From the Wave (2) low at 5592, 100% of Wave (1) is 5592 + 80 = **5672**, and 161.8% is **5721.44**. The first scale does not require Wave 3 to finish. After the partial, the remainder can work toward those extensions while the trail follows structure.

If the distance from a legal trigger to the first DNA target cannot pay 2:1, pass. A Wave 3 label is not a reason to accept a 1:1 ticket. Conservative DNA work often asks for 1:3. Aggressive work uses 1:2. This article’s 2:1 scale is the first partial used on the lab’s multi-timeframe ES tickets. Know which hurdle your style requires, then size only tickets that clear it.

## When the invalidation is too far away

Sometimes the count is legal and the stop is honest, and the size still does not fit. That is a distance problem, not a labeling problem.

In the same teaching chart, a trader who refuses the 5M trigger and buys 5600.25 with a stop under the **4H** Wave 2 origin at **5480** is using 120.50 points. On MES that is 120.50 × 5 = **$602.50** per contract. One micro already exceeds the $500 cap. The 4H count can still be alive. This account cannot fund that stop at 1%.

Three legal responses, in order:

1. **Reduce size.** If a smaller contract still fits, take fewer contracts. Two MES instead of eight is a reduction. Zero MES is also a reduction. Rounding up is not.
2. **Wait for a lower-timeframe entry.** A finished 1H Wave 2 plus a 5M trigger candle often cuts 40.50 points of origin risk down to 12.50 points of candle risk. The 4H origin stays written as the degree invalidation. The working stop stays on the trigger.
3. **Skip the trade.** If even one micro contract at the structurally valid stop exceeds 1%, cash is the position. Do not tighten the stop inside the invalidation to force the size. Do not raise the risk percent because the chart “looks clean.”

A far invalidation is common on daily Wave 2 origins and on Wave C entries whose Wave A is long. Measure first. If the math fails, the setup is for a different account, a different timeframe, or a different day.

## Common sizing mistakes

- **Sizing from the target.** Contracts come from the stop, not from how far 161.8% sits.
- **Using the 4H origin as the working stop on a 5M ticket.** Write 5480 as the degree death price. Trade the trigger-candle stop.
- **Widening 5587.75 down to 5560 after the fill.** That is a new, larger risk. The formula already spent the 1%.
- **Taking one ES because “the micro is for small accounts.”** If one ES risks more than 1%, the micro is the correct contract.
- **Ignoring Wave 3 length.** A middle wave that cannot match Wave 1 does not deserve a full-size add.
- **Keeping a Wave 5 ticket after Wave 4 overlaps Wave 1.** The standard impulse is dead. Size goes to zero.
- **Copying the teaching prices onto a live chart.** The numbers are a worked example.

## Practical checklist

1. Name the count and its hard invalidation: Wave 2 origin, Wave 4 versus Wave 1, Wave 3 length, or the zigzag / flat death price.
2. Wait for the trigger candle if your plan uses one. Mark entry one tick beyond that candle.
3. Place the stop just beyond the invalidation, or just beyond the trigger candle when that stop is tighter and still on the legal side of the invalidation.
4. Measure stop distance in points. Multiply by $50 for ES or $5 for MES.
5. Divide 1% of equity by that dollar risk. Round down. If the result is under one contract, reduce, drop a timeframe, or skip.
6. Mark 2:1 from the working risk. Take the partial there. Trail the remainder. Do not widen the original stop.

:::rules Key rules
1. Wave 2 cannot retrace beyond the start of Wave 1. Wave 4 cannot enter Wave 1 territory in a standard impulse. Wave 3 cannot be the shortest of Waves 1, 3, and 5.
2. Zig-Zag Wave C uses the start of Wave A as the death price. A Flat dies if Wave B breaks the family’s B rule, including the inverse 161.8% cap on Expanded and Running Flats.
3. Place the stop just beyond the invalidation, or beyond the trigger candle when that stop is tighter and still structurally valid. Never widen the stop through the invalidation.
4. Contracts = (account × risk %) ÷ (stop points × point value). ES is $50 per point. MES is $5 per point. Round down.
5. Scale a partial at 2:1. Trail the remainder. If the valid stop is too far for 1% risk, reduce size, wait for a lower-timeframe entry, or skip.
:::

The chapter **Trade Execution** is the practice floor for this ticket: conservative Wave 3 long, aggressive Wave 3 short, conservative Wave 5, and Zig-Zag Wave C, each with entry, stop, and target already defined. Drill those three levels there, then rebuild the same invalidation, stop distance, and 1% size on a live ES or MES chart before you trust a contract count.
