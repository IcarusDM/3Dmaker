# Next: start-to-finish generation

A plan only (2026-12-29). Nothing here is built or approved. Work items live in [BACKLOG.md](BACKLOG.md) (B-numbers)
and the larger design in [PLAN.md](PLAN.md); this page says what order gets from a description to a finished video,
and how [test mode](../Desktop/docs/README.md#test-mode) exercises each stage.

**Target:** the party story in BACKLOG.md goes from one typed description to an MP4 that shows what it says, with no
hand fixes. Today a still-object story in a clearing gets there; that story does not.

## The stages today

| Stage | Today | Gap to the target | Exercise in test mode |
| --- | --- | --- | --- |
| 1. Plan | Groq writes title, objects, shots | Refusals read as "too long" (B-01); people and actions silently dropped (B-02); no user script (B-03); the plan has no field for people, actions, places or movement | `plan --file` with hand-written plans; broken plans must fail with a clear message |
| 2. Cast | Word search, Groq picks | Matching by words (B-15); no characters, places or vehicles to cast (B-04, B-06, B-07) | `cast`, `pick`, `search` |
| 3. Stage | Models set down in one clearing | Nothing acts (B-05); one setting (B-06); placement by size, not by the story; nothing carries identity or position across shots (B-08) | `stage`, then `state`, `seek`, the shot commands |
| 4. Narrate | EasyVoice + Whisper | Odd line endings (B-16); length runs 10–20 % over | Not covered: test mode times lines by reading speed. Needs a normal-mode run |
| 5. Review | Swap, re-record, redo one shot | No instruction-based revision, preview or locks (B-12) | `review`, `swap`, `rewrite`, `redo-shot` |
| 6. Export | Silent or narrated MP4 | Nothing checks the finished frames; no music or effects (B-13) | `export`; a normal-mode run for sound |

## Order

1. **Stop the app misleading you:** B-01, B-02, B-03. B-03 also gives a way in that does not depend on Groq agreeing.
2. **Decide before building** (owner): the four choices in PLAN.md section 8, and B-09 (violence, weapons, refusals).
3. **Write down the shot format** (PLAN.md phase 1) before B-04 to B-07: cast members with stable ids, actions over
   time, a setting per shot, paths for movement. Without it each story needs new code, and B-08 has nothing to hold.
   Extend the plan shape Groq is asked for to match, and `plan --file` follows with no second format.
4. **One scene that proves it** (B-04 to B-07): party room → back door → yard → car drives away. Build in this order,
   each watchable: one rigged character standing; walk and run along a path; the two settings and the door; the car
   and getting in; then dance, fall, turn, shake head.
5. **Continuity** (B-08), then placement and framing from what the story says.
6. **Revision and polish:** B-12, B-13, B-16.
7. **Proof:** B-20, plus a repeatable end-to-end run.

## What test mode should gain as stages arrive

Add these with the feature they test, not before:

- A command and a `state` field for every new operation (characters, actions, settings, paths). `state` is how an
  agent checks a result without looking at pixels.
- A saved set of plan files (party, camp, car chase) run with `pipeline --export`, so a change is judged on the same
  stories each time.
- A command that returns a still of a given shot and time, so agents can check framing without exporting.
- Keeping an unstaged plan across a page reload.

## Not provable in test mode

Groq's behaviour (refusals, malformed JSON, how well it picks models), narration and word timing, and the sound mix.
Each release needs one normal-mode run of **New project** and an export with sound.
