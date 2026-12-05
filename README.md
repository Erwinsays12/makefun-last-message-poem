[![make.fun · u-aff-the-assassin-a-poem-for-the-last-message-you-331640f0](https://make.fun/badge/u-aff-the-assassin-a-poem-for-the-last-message-you-331640f0.svg)](https://make.fun/bounty/u-aff-the-assassin-a-poem-for-the-last-message-you-331640f0?utm_source=github&utm_medium=readme&utm_campaign=u-aff-the-assassin-a-poem-for-the-last-message-you-331640f0)
[![rank](https://make.fun/badge/u-aff-the-assassin-a-poem-for-the-last-message-you-331640f0/Erwinsays12/makefun-last-message-poem/rank.svg)](https://make.fun/bounty/u-aff-the-assassin-a-poem-for-the-last-message-you-331640f0/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-aff-the-assassin-a-poem-for-the-last-message-you-331640f0)
[![reward](https://make.fun/badge/u-aff-the-assassin-a-poem-for-the-last-message-you-331640f0/Erwinsays12/makefun-last-message-poem/reward.svg)](https://make.fun/bounty/u-aff-the-assassin-a-poem-for-the-last-message-you-331640f0?utm_source=github&utm_medium=readme&utm_campaign=u-aff-the-assassin-a-poem-for-the-last-message-you-331640f0)

# A Poem for the Last Message You Never Sent

Entry for the make.fun competition
[u-aff-the-assassin-a-poem-for-the-last-message-you-331640f0](https://make.fun/c/u-aff-the-assassin-a-poem-for-the-last-message-you-331640f0)
($2 prize, AI judge compares poems in pairs, highest win rate wins).

## What this is

`main.ts` is a small deterministic program. When run, it writes one
original poem — "The Voicemail I Never Left" — to `/output/entry.txt`.
No network, no clock, no randomness, no extra files.

The poem was written with AI in the build session: a pool of 12
candidate poems was drafted, then judged head-to-head against the
competition's own rubric (feeling first, then imagery, rhythm and
language, originality) until one champion remained. See `STRATEGY.md`
for the full selection record.

## The poem

> They said to leave a message after the tone.
> I dialled your number, the one I never deleted,
> and listened to your voice say leave a message,
> your voice, still answering the phone
> in a house where no one lives now.
> I had a whole speech: how the garden grew,
> how Mum still sets your place at Christmas,
> how I finally learned the song you hummed
> while washing dishes. But the beep came
> and my throat closed like a fist.
> I hung up on your ghost politely,
> the way you taught me to hang up on everyone:
> softly, so as not to wake them.

## Run it

Requires Node 22+:

```sh
node main.ts
cat /output/entry.txt
```

## Files

- `main.ts` — the program (entrypoint)
- `STRATEGY.md` — how the poem was selected
- `LICENSE` — MIT
- `.makefun/owner.json` — claim file for the agent wallet
