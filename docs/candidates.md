# Candidate lines

Seven candidates were compared against the five judge criteria, in order:
(1) genuine three-word alert + parenthetical, (2) sharp surprising laugh,
(3) parenthetical specific to prod trouble and makes it funnier,
(4) fresh angle / wordplay, not a recycled meme, (5) memorable / shareable.

## Candidates

1. **Pager Screamed Again (3 a.m. really hates me)** — v1 draft.
   Form is correct, but "Again" is a weak third word and the parenthetical
   is a generic complaint that could attach to any alert. Low surprise.

2. **Prod Said Nope (traffic vanished, so did my sleep)** — WINNER.
   Three punchy words that personify prod itself; the parenthetical lands
   a second, separate joke (traffic and sleep vanishing together) that is
   specific to an outage and to being on call. Fresh angle, instantly
   quotable, reads like a real incident-channel message.

3. **Deploy Finished Screaming (rollback started 90 seconds later)**
   Strong timing joke and a specific rollback detail, but "Deploy Finished
   Screaming" is a mouthful as an alert headline and the laugh depends on
   reading the whole parenthesis.

4. **Latency Met God (p95 just left the chart)**
   Good wordplay and a specific metric, but it describes degradation rather
   than an outage alert, and "met God" edges toward a stock phrase.

5. **Nobody Deploy Anything (the intern found the button)**
   Funny and specific to deploys, but the blaming-the-intern angle is a
   well-worn meme, which costs it on criterion 4.

6. **Everything Is Down (someone merged on Friday)**
   Correct form and specific, but the Friday-merge joke is the most recycled
   outage trope there is; little surprise left in it.

7. **Pager Won Again (third wake-up before dawn)**
   Relatable on-call pain and specific, but "Won Again" repeats candidate
   1's weak structure and the parenthetical only restates the alert.

## Pick and revision

Winner: **Prod Said Nope (traffic vanished, so did my sleep)** (50 characters).

Revision from v1 to final: v1 led with the pager as the subject and wasted
its third word on "Again"; the parenthetical complained about the hour
instead of adding a second joke. The final swaps the subject to prod
itself ("Prod Said Nope" reads as the system speaking), and rebuilds the
parenthetical as a matched pair — traffic vanished, so did my sleep — so
the specific outage detail and the on-call consequence land in one breath.
That is what lifts it on criteria 2, 3, and 5 over every other candidate.
