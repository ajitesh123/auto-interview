# Brief: OpenAI audio shutdowns 2027 (night run, Dec 5 2026)

**Gap / news:** No big voice/AI-calling/LMS launch in the 48 h radar (Dec 3–5). Best gap: OpenAI is shutting down
`tts-1`, `tts-1-hd` and `gpt-4o-mini-tts` on **Jan 6, 2027** (notice Oct 1), with `gpt-realtime-2.1-mini` as the
named replacement, which does NOT work on `/v1/audio/speech`. More shutdowns follow (Jan 20 realtime/audio
models, Feb 26 `whisper-1` + `gpt-4o-*-transcribe` + `/v1/audio/translations`), and on **Dec 1, 2026** OpenAI
added `gpt-realtime-2` and `gpt-live-1` (shutdown Jun 1, 2027). Speech Central (Dec 5) and dev.to/GitHub issues show
builders searching "gpt-4o-mini-tts replacement" now; searches will rise toward the deadline. We have no page on it
(grep data/blog: no deprecation/shutdown owner page).

**Reader:** developers and voice-agent builders (incl. AI automation agencies in India) who call OpenAI TTS or
Whisper. **After the page they can:** list every OpenAI audio model they use with its shutdown date and
replacement, estimate the new cost per minute, and follow a 6-step migration (or pick a non-OpenAI TTS).

**Target queries:** openai tts deprecation, gpt-4o-mini-tts replacement, tts-1 shutdown, openai tts shutdown
january 2027, whisper-1 deprecation, gpt-realtime-2.1-mini text to speech, openai tts alternative, gpt-transcribe
vs whisper.

**Sources (opened Dec 5 2026):** OpenAI deprecations page (all audio rows); OpenAI TTS guide (quote: shutdown
Jan 6 2027; "gpt-realtime-2.1-mini isn't a supported model for /v1/audio/speech"; 13 voices); model pages:
gpt-realtime-2.1-mini ($10/$20 audio, $0.60 text in), gpt-4o-mini-tts ($0.60 text in, $12 audio out), tts-1 ($15/1M
chars), tts-1-hd ($30/1M chars), whisper-1 ($0.006/min), gpt-transcribe ($0.0045/min), gpt-live-transcribe
($0.017/min); OpenAI pricing (gpt-realtime-2.1 $32/$64; gpt-live-1.1 $0.05/min active); realtime costs guide (1
token / 50 ms assistant audio); OpenAI community thread (email Oct 1, no replacement named in the email);
OpenAI 2.1 announcement thread (user-reported regressions); ElevenLabs API pricing (Flash/v4 Turbo $0.04/1K, v4
$0.08/1K, Scribe $0.20/h); Cartesia pricing (1 credit/char, 750–800 credits/min, overage $38–65/1M).

**Worked numbers (assumptions stated on the page):** 800 characters per minute of speech (Cartesia's 750–800);
20 output audio tokens per second (OpenAI realtime costs guide; assumed for gpt-4o-mini-tts too). Per minute:
tts-1 $0.012, gpt-4o-mini-tts ≈$0.0144, gpt-realtime-2.1-mini $0.024, tts-1-hd $0.024, Cartesia (Scale overage)
$0.0304, ElevenLabs Flash/v4 Turbo $0.032, ElevenLabs v4 $0.064, gpt-realtime-2.1 $0.0768. Audio output token
price $12 → $20 = +66.7% regardless of the token rate.

**Visuals:** KeyFacts; LessonCards summary; StatRow; CompareTable shutdown calendar; Figure BarList cost per
minute; Flow migration steps; QuickCheck; decision LessonCards; transcription CompareTable.

**Not allowed:** latency numbers we can't source, Azure MAI prices (masked on Azure page), paused claims.
