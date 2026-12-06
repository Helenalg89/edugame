# UI/UX design for children aged 3 to 6

Our players can't read (or are just starting), have limited fine motor control, short attention spans, and a strong need to feel successful. They are also playing on a device chosen and handed over by an adult. Every rule below follows from that.

## 1. What 3-to-6-year-olds can and can't do

| Ability | Ages 3-4 | Ages 5-6 | Design consequence |
|---------|----------|----------|--------------------|
| Reading | None; recognise some logos and letters | Letters, some syllables, a few words | All instructions spoken; text is a bonus, never required |
| Fine motor | Very limited | Improving | Big targets, tap rather than precise drag |
| Gestures mastered | Tap, simple swipe, simple drag | Tap, swipe, drag | No pinch, double-tap, long-press or two-finger gestures |
| Attention | A few minutes per activity | 5-10 minutes | Short rounds (3-5 items), clear end |
| Abstract symbols | Weak | Growing | Use concrete pictures and characters, not abstract icons |
| Frustration tolerance | Low | Low to medium | Errors are gentle, never punishing |

Sources: [NN/g: physical development and children's UX](https://www.nngroup.com/articles/children-ux-physical-development/), [NN/g: kids' cognition](https://www.nngroup.com/articles/kids-cognition/), [Smashing Magazine: practical guide to designing for children](https://www.smashingmagazine.com/2024/02/practical-guide-design-children/).

## 2. Touch and interaction

- **Touch targets at least 2 cm × 2 cm** (about 76-80 dp on a typical phone). NN/g found young children need targets about four times the 1 cm adult recommendation. Android's general minimum is 48 dp, which is too small for this age.
- **Space targets generously** (at least 1 cm / ~40 dp apart) so a palm or an off-centre tap doesn't hit the wrong answer.
- **Prefer tap over drag.** If an activity uses drag, also accept "tap the object, then tap the destination", and snap the object when it's dropped close enough. NN/g observed children giving up when slightly misplaced items vanished.
- **No time pressure** on answers. No reflex tasks.
- **Forgive accidental touches.** Ignore multi-touch and touches during animations; debounce taps (~300 ms) so a double-hit doesn't answer twice.
- **Keep important controls away from the screen edges**, where a holding hand rests and where Android's system gestures live.
- **Portrait orientation with one-handed reach** for the main answers, or lock to one orientation per screen and never rotate mid-game.

## 3. Audio-first instructions

- **Every instruction is spoken** when a screen appears, in the selected language, by a warm, friendly voice (ideally recorded, see [tech-stack.md](tech-stack.md)).
- **A big "repeat" button** (speaker icon, or tapping Lúa the mascot) replays the instruction at any time.
- **Short sentences**, one instruction at a time: "Tap the apple" rather than "Look at all of these fruits and find the one that is an apple."
- **Name things when they're touched** (counting aloud "1, 2, 3...", saying the letter sound). This links symbol, sound and meaning.
- **Show, then tell.** For a new game, Lúa demonstrates once (animated hand) before the child tries.
- **Don't talk over the child's action.** Stop the current speech when they tap; avoid long voice-overs they have to sit through.
- **Background music off by default**, or very quiet. It competes with speech and adds cognitive load ([Hirsh-Pasek et al., 2015](https://www.psychologicalscience.org/publications/educational-apps.html)).

## 4. Feedback

- **Immediate:** under ~0.5 s from tap to response.
- **Correct answer:** short happy sound + visual (bounce, sparkle) + a spoken phrase that names what they did ("¡Sí, son cuatro manzanas!" / "Yes, four apples!"). Saying *what* was right reinforces the concept.
- **Wrong answer:** gentle and neutral. A soft sound and a small shake, never a loud buzzer, red X or sad character. Offer a hint, not the answer, on the first mistake (highlight, re-read the question). After two misses, scaffold more strongly (fewer options, demonstrate). See [teaching-techniques.md](teaching-techniques.md) for scaffolding.
- **Praise effort and strategy, not intelligence:** "You counted them one by one!" rather than "You're so smart!" ([Gunderson et al., 2013](https://pmc.ncbi.nlm.nih.gov/articles/PMC3655123)).
- **End of round:** a short, calm celebration and a clear "done" state. Stars or stickers are a record of what was done, never something to buy or lose.

## 5. Visual design

- **Colour:** bright but not saturated everywhere. Use one strong accent for the thing to tap and calmer backgrounds. Keep contrast at least 4.5:1 for any text and 3:1 for important shapes ([WCAG 2.2](https://www.w3.org/TR/WCAG22/)).
- **Never rely on colour alone.** About 1 in 12 boys has colour vision deficiency. Pair colours with shapes, patterns or names ("the red circle").
- **Little clutter.** One task per screen, the question area clearly separated from the answer area, no decorative animation near the answers. Distracting motion and "hotspots" reduce learning ([Hirsh-Pasek et al., 2015](https://www.psychologicalscience.org/publications/educational-apps.html)).
- **Concrete, recognisable images** (apple, cat, ball) rather than abstract icons. Navigation icons should be big and pictorial (house = home).
- **Typography** for early readers: large (at least 24-32 px for letters to read), a clear sans-serif with a single-storey "a" and distinct "b/d/p/q" (for example Andika or a school-style font). Use letters as children see them at school; in Spain, children often learn both print and cursive ("letra ligada"), so check which one the target classrooms use.
- **Consistent layout** across games: replay button, home button and progress in the same place every time.
- **A friendly guide character** (Lúa the owl) gives instructions and reacts. Characters children trust help learning ("parasocial" relationships), but must never be used to pressure them (section 7).

## 6. Navigation and structure

- **Shallow navigation:** at most 2 taps from home to a game.
- **Home is always one tap away**, but put it where it won't be hit by accident (or require a short hold).
- **No dead ends,** no text menus, no settings in the child's area.
- **Short sessions:** rounds of 3-5 items, games of a few minutes. A natural stopping point is a feature, not a loss.
- **Parents' area behind a parental gate:** a task an adult can do and a young child can't, such as "Tap the number seven" written as a word in the parent's language, or a short multi-step instruction. Put settings, language choice for older kids, progress reports, privacy policy and any external link there.

## 7. Avoiding dark patterns (non-negotiable)

Radesky et al. (2022) coded the apps most used by 160 children aged 3-5: **95% of children** were exposed to design that prolongs play, and **80%** to design that pushes purchases ([JAMA Network Open](https://pmc.ncbi.nlm.nih.gov/articles/PMC9206186/)). We commit to none of these:

| Pattern | Example | Our rule |
|---------|---------|----------|
| Parasocial pressure | Character looks sad when the child wants to stop | Lúa is always happy to see you come back and fine with you leaving |
| Time pressure | Countdown timers, "come back in 3 hours" | No timers, no energy/lives systems |
| Navigation constraints | Can't exit until you watch something | Exit is always available |
| Lures | Flashing gift boxes, mystery rewards | Rewards are predictable and tied to learning |
| Autoplay / endless | Next game starts automatically | Each game ends; the child chooses the next |
| Ads | Any | None. No ad SDKs at all |
| Purchases | Coins, locked content in the child area | None in the child area. If ever monetised, a one-time purchase behind the parental gate |
| Streaks / loss aversion | "Don't lose your streak!" | No streaks, nothing that is lost by not playing |

This also follows Google Play's Families policy on ads and manipulative tactics, and the UK ICO's Children's Code standard on "nudge techniques". See [child-privacy.md](child-privacy.md).

## 8. Bilingual design

- The language is chosen once (by the adult, or by flag icons with spoken names) and remembered.
- Every string and every audio clip exists in both languages; CI checks that no key is missing.
- Don't mix languages in a single instruction. For "learn the other language" modes, design them as separate, explicit games.
- Content must be culturally appropriate in both languages (letters: Spanish has "ñ" and "ll"/"ch" digraphs; English letter names differ from letter sounds).

## 9. Testing with children

- Test early with paper or a rough prototype. Children aged 3-6 can't explain problems, so **observe**: where do they hesitate, tap repeatedly, look at the adult, or give up?
- Test with both age groups and both languages.
- Always with a parent's consent and present; don't record faces without explicit permission.

## Design checklist for every new screen

- [ ] Instruction is spoken automatically and can be replayed
- [ ] Works without reading
- [ ] Targets ≥ 2 cm, well spaced, away from edges
- [ ] Tap alternative for any drag
- [ ] No timers, no penalties, gentle error feedback with a hint
- [ ] Colour is never the only cue
- [ ] Nothing moves near the answers except feedback
- [ ] Exit/home is available; no autoplay into the next game
- [ ] No external links, ads or purchases outside the parental gate
- [ ] Both languages complete

## Sources

- Nielsen Norman Group, [Physical development and children's UX](https://www.nngroup.com/articles/children-ux-physical-development/); [Children's cognition](https://www.nngroup.com/articles/kids-cognition/); [Young users topic](https://www.nngroup.com/topic/young-users/)
- Smashing Magazine, [A practical guide to designing for children](https://www.smashingmagazine.com/2024/02/practical-guide-design-children/) (2024)
- UXmatters, [UX design for kids: key design considerations](https://uxmatters.com/mt/archives/2020/01/ux-design-for-kids-key-design-considerations.php)
- Hirsh-Pasek, K., Zosh, J. M., Golinkoff, R. M., Gray, J. H., Robb, M. B., & Kaufman, J. (2015). [Putting education in "educational" apps: Lessons from the science of learning](https://www.psychologicalscience.org/publications/educational-apps.html). *Psychological Science in the Public Interest*, 16(1).
- Radesky, J. et al. (2022). [Prevalence and characteristics of manipulative design in mobile applications used by children](https://pmc.ncbi.nlm.nih.gov/articles/PMC9206186/). *JAMA Network Open*, 5(6), e2217641.
- Gunderson, E. A. et al. (2013). [Parent praise to 1- to 3-year-olds predicts children's motivational frameworks 5 years later](https://pmc.ncbi.nlm.nih.gov/articles/PMC3655123). *Child Development*, 84(5).
- Google, [Touch target size](https://support.google.com/accessibility/android/answer/7101858)
- W3C, [Web Content Accessibility Guidelines (WCAG) 2.2](https://www.w3.org/TR/WCAG22/)
- UK ICO, [Age appropriate design: a code of practice for online services](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/childrens-information/childrens-code-guidance-and-resources/age-appropriate-design-a-code-of-practice-for-online-services/)
