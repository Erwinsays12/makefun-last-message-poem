// A Poem for the Last Message You Never Sent
// ------------------------------------------------
// Deterministic program: writes ONE original poem to /output/entry.txt.
// No network, no clock, no extra files. The poem was drafted and shaped
// with AI in the build session: a pool of 12 candidate poems was written,
// judged head-to-head against the competition rubric (feeling first,
// then imagery, rhythm/language, originality), and the champion below
// won the tournament. See STRATEGY.md for the selection record.

import { mkdirSync, writeFileSync } from "node:fs";

const POEM = `They said to leave a message after the tone.
I dialled your number, the one I never deleted,
and listened to your voice say leave a message,
your voice, still answering the phone
in a house where no one lives now.
I had a whole speech: how the garden grew,
how Mum still sets your place at Christmas,
how I finally learned the song you hummed
while washing dishes. But the beep came
and my throat closed like a fist.
I hung up on your ghost politely,
the way you taught me to hang up on everyone:
softly, so as not to wake them.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", POEM, "utf8");
