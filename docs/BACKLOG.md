# Backlog

Changes waiting to be built. Add new requests here; the planning thread assigns them to the development
thread. Status: `open`, `in progress`, `done`. Priority: P1 first. Larger design is in [PLAN.md](PLAN.md).

## Case that drives B-01 to B-09 (2026-12-29)

> "a house party with drinks and dancing, man pulls gun and shoots everyone, police bust in and chase him out
> back door, shooter hops in a car and drives away, police run after car but cant keep up and stop. shake
> heads and turn around walking back into the house"

The app answered: "Groq could not finish that this time… make the description or the video shorter."

**What was found** (reproduced against the planner):
1. **Groq refused it.** The rejected output was `I'm sorry, but I can't help with that.` Groq reports a
   refusal as "Failed to generate JSON", and the app retries four times, then blames length.
2. **Refusals are not only about the shooting.** A version with a stolen cake and a chase was also refused
   4 of 4 times. A car-leaving story and a dog-and-ball story passed (the dog one was refused once first).
   The planner's strict "nothing can act, no people" rules may contribute; not confirmed.
3. **Even accepted stories lose the story.** People and actions are dropped and the narration describes still
   objects in a clearing. This story needs people, actions, a house interior, a back door, a yard, a street
   and a moving car. The app has none of these as a generated scene.

## Items

| ID | P | Status | Change | Done when |
| --- | --- | --- | --- | --- |
| B-01 | 1 | open | Recognise a refusal, do not retry it four times, and say the AI service declined this story | The message says it was declined, not that it was too long; text is kept |
| B-02 | 1 | open | Before generating, say which parts of a story cannot be shown (people, actions, places, vehicles) and let the user decide | No story is silently turned into still objects |
| B-03 | 1 | open | Accept the user's own script or shot list in New project, so planning does not depend on the AI rewriting it | A typed shot list produces those shots and lines |
| B-04 | 1 | open | People: rigged characters with a standard skeleton, several in one shot | A crowd stands in a scene |
| B-05 | 1 | open | Actions: idle, walk, run, dance, fall, stop, turn, shake head, enter a car | Actions can be set per character per shot |
| B-06 | 1 | open | Settings besides the clearing: house interior with a back door, yard, street | A shot can be indoors, then outside |
| B-07 | 1 | open | Moving vehicles with a character getting in and driving off | Car drives away while others run and stop |
| B-08 | 2 | open | Continuity: the same characters, places and positions carry across shots | "him" is the same person in every shot |
| B-09 | 2 | open | Decide the content policy for fictional violence and weapons, and what happens when the text model declines (owner's decision) | Written rule; the app behaves as it says |
| B-10 | 1 | done | Groq JSON failures: retries, limits, logging | Committed on Alpha |
| B-11 | 1 | done | 9:16 framing is far too wide; group shots clip objects | New project reel needs no manual camera fixes |
| B-12 | 2 | open | Revise by instruction with preview, locks and per-layer undo | See PLAN.md |
| B-13 | 2 | open | Effects: light rays, fog, rain, particles; music and sound effects | Addable per shot |
| B-14 | 2 | open | Turn and resize a model by hand | Control in the inspector |
| B-15 | 3 | open | High quality mode can miss common objects (no dog found) | Falls back or offers choices |
| B-16 | 3 | open | Narration lines can end oddly ("…loops around the.") and imply things not shown | Lines are complete sentences that match the shot |
| B-17 | 3 | open | Animated models move in place | Animation moves with a path |
| B-18 | 3 | open | Dawn Crossing underwater shot shows boat stands; rocks float | Shot looks right |
| B-19 | 3 | open | Assets sidebar scrolls sideways | No sideways scroll |
| B-20 | 2 | open | Rerun the long test suites; try "More sources" and 1:1 | Results recorded in STATUS.md |
| B-21 | 2 | open | Test mode: progress messages say "with Groq" although Groq is not called | Messages name the test-mode source |
| B-22 | 2 | open | Cars and people stay on set; taking one off needs a manual remove per story beat | The plan can say when something leaves |
| B-23 | 3 | open | Saved projects embed models and reach about 53 MB, above GitHub's 50 MB advice | Projects reference the library instead |

## Suggested order
1. B-01, B-02, B-03: small, and they stop the app misleading you.
2. B-04 to B-07 on one short scene (party → back door → car). This is the large piece and overlaps PLAN.md
   phases 1 and 3, which are not approved yet.
3. B-08, then B-12 and B-13.
