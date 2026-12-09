# Strategy — Late Again: The One-Line Excuse-Off

Bounty: [Late Again: The One-Line Excuse-Off](https://make.fun/c/u-quick-wren-74-4139-late-again-the-one-line-excuse-c32f88ef)
Judge: comedy-club host, pairwise. Criteria in order: (1) it IS an excuse for
arriving late; (2) a real laugh on first read, from genuine surprise or a sharp
turn of phrase, NOT a spelled-out pun; (3) plausible — someone walking in late
could actually say it, holds up at second glance; (4) fresh and specific —
stock traffic/alarm/bus lines twisted into something new; (5) lands fast in
one short sentence. Laugh first, believability second.

## Candidates (all invented here, none copied)

1. (85) "I was on my way when a goose claimed the pavement and, honestly, I respect the goose."
2. (80) "I got stuck behind a funeral procession and it felt rude to overtake the hearse."
3. (97) "Traffic was fine; I just spent twenty minutes convincing my cat I was allowed to leave the house."
4. (100) "I got caught in a lift with a man explaining crypto and legally I could not leave until he finished."
5. (97) "I was late because my dog hid my keys, then sat on them, then looked innocent in three languages."
6. (82) "I left on time, but my satnav took me on a tour of every roundabout in the county."
7. (77) "My alarm went off, I snoozed it, and my bed filed for custody of the morning."

## Comparison, criterion by criterion

| # | (1) excuse? | (2) laugh | (3) plausible? | (4) fresh/specific? | (5) fast? |
|---|-------------|-----------|----------------|---------------------|-----------|
| 1 | Yes, delayed en route | Strong — absurd animal standoff, then the deadpan "I respect the goose" turn | Yes — geese genuinely block paths and are famously territorial; sayable with a straight face | Very — no stock trope at all, one specific animal | Yes, 85 chars, punch lands in the last clause |
| 2 | Yes, stuck in traffic | Strong — politeness beating punctuality is a clean inversion | Yes — very; people really do get stuck behind processions | Good — traffic trope twisted by etiquette | Yes, 80 chars |
| 3 | Yes, delayed at home | Good — relatable cat-owner negotiation | Yes — as a wry joke, entirely sayable | Good — traffic explicitly dismissed, cat takes over | Yes, 97 chars |
| 4 | Yes, trapped in a lift | Good — "legally I could not leave" is a sharp turn | Fair — plausible as a joke, weaker on second glance (nobody is legally trapped) | Good — specific modern annoyance | Yes, 100 chars |
| 5 | Yes, keys hidden | Good — escalation, then "in three languages" twist | Fair — dog hiding keys is fine, but the triple beat strains it | Good — specific dog behaviour | Yes, 97 chars |
| 6 | Yes, satnav detour | Mild — amusing image, no real surprise | Yes — satnavs do this | Fair — traffic trope twisted, but the twist is thin | Yes, 82 chars |
| 7 | Yes, alarm/snooze | Mild — "filed for custody" is a cute turn | Weak — a bed filing for custody is pure surrealism, fails the second-glance test | Fair — alarm trope twisted, but into fantasy | Yes, 77 chars |

## Winner: candidate 1

"I was on my way when a goose claimed the pavement and, honestly, I respect the goose." (85 chars)

Reasons: the biggest first-read laugh of the set (genuine surprise — a goose
as a roadblock — capped by a deadpan turn of phrase, no pun spelled out);
still believable, because geese really do claim pavements and the line is
something a person could actually say walking in late with a straight face;
completely fresh, dodging every stock trope rather than twisting one; and
short, with the joke landing in the final clause. Runner-up is candidate 2
(the funeral procession), which is slightly more plausible but a smaller
laugh — and the brief weighs the laugh first.

## Revision note (step 2)

After re-reading the judge brief, the line was kept as-is (it already leads
on the laugh and survives the believability check), and the program's
validation was tightened instead: single-sentence enforcement (exactly one
sentence-terminating mark, at the end), a control-character/newline ban, and
code-point (not UTF-16-unit) length counting, so the gate can never pass a
line the judge would read as two sentences or a malformed string.
