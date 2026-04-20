# NovaBrew Coffee Taste Profile Quiz - Requirements

## Overview
A web-based personality quiz that matches coffee subscribers to their "coffee personality" and recommends specific NovaBrew coffees based on their results. The quiz should feel playful, shareable, and brand-forward while still serving a real personalization purpose for NovaBrew's subscription experience.

## Personality Types

### Bold Explorer
This personality loves intensity, confidence, and high-impact flavor. They want coffee with real presence and are drawn to bold experiences that feel decisive rather than timid.

### Smooth Operator
This personality values balance, polish, and consistency. They want a coffee experience that feels reliable, high-quality, and easy to love without being boring.

### Cozy Classic
This personality is comfort-first. They associate coffee with warmth, ritual, softness, and familiar pleasures like a slow weekend morning or a favorite comfort movie.

### Wild Card
This personality is adventurous and curious. They love novelty, unusual experiences, and the feeling of discovering something before everyone else.

## Coffee Pairings

### Bold Explorer
- `Double Down`: extra-bold espresso roast, Italian-style, thick crema, high confidence
- `Midnight Summit`: dark roast, smoky, bold, Indonesian origin

### Smooth Operator
- `Sunrise Blend`: medium roast, balanced, caramel and chocolate notes, Colombian

### Cozy Classic
- `Sunday Paper`: medium roast, hazelnut and vanilla notes, comfort-driven house blend

### Wild Card
- `Off the Map`: experimental processing, funky fruit notes, rotating micro-lot
- `Wildflower`: light roast, floral and fruity, bright Ethiopian profile

## Quiz Questions

### Question 1: Pick a movie night vibe.
- A) A tense thriller with sharp dialogue and zero wasted scenes. -> Bold Explorer
- B) A polished crowd-pleaser that everyone ends up loving. -> Smooth Operator
- C) A cozy comfort movie you have seen five times already. -> Cozy Classic
- D) An offbeat indie film that makes you say, "Wait, that was actually brilliant." -> Wild Card

### Question 2: Which vacation sounds best?
- A) A fast-paced city where every stop feels intense and memorable. -> Bold Explorer
- B) A beautifully planned resort with great food and no bad surprises. -> Smooth Operator
- C) A quiet cabin with blankets, books, and absolutely nowhere to be. -> Cozy Classic
- D) A spontaneous trip to somewhere most people cannot find on a map. -> Wild Card

### Question 3: Your ideal weekend soundtrack is:
- A) Something bold and high-energy that makes you feel unstoppable. -> Bold Explorer
- B) A playlist with smooth, familiar favorites and zero skips. -> Smooth Operator
- C) Acoustic, mellow, and a little nostalgic. -> Cozy Classic
- D) A strange but amazing mix you discovered before everyone else. -> Wild Card

### Question 4: Pick the kind of main character you usually root for.
- A) The fearless one who charges straight into the hard thing. -> Bold Explorer
- B) The calm, capable one who always has it together. -> Smooth Operator
- C) The warm-hearted one who makes everyone feel at home. -> Cozy Classic
- D) The wildcard genius who does everything their own way. -> Wild Card

### Question 5: If your personality were a fashion choice, what would it be?
- A) A sharp black jacket that makes a statement. -> Bold Explorer
- B) Clean, timeless pieces that always work. -> Smooth Operator
- C) Oversized sweaters and something soft enough to nap in. -> Cozy Classic
- D) A look that makes people ask, "Wait, where did you get that?" -> Wild Card

### Question 6: Which social role sounds most like you?
- A) The one who confidently picks the place and sets the tone. -> Bold Explorer
- B) The one everyone trusts to make a solid choice. -> Smooth Operator
- C) The one who brings warmth, comfort, and the good snacks. -> Cozy Classic
- D) The one who introduces the group to something new and unexpectedly great. -> Wild Card

## Quiz Logic
- Each answer maps to one personality type.
- Track a running tally across all questions.
- At the end, the highest count becomes the primary result.
- The second-highest count becomes the secondary result.
- If there is a tie, use a deterministic tie-break rule that still produces a single primary and single secondary result.

## Visual Style
The quiz should use a playful visual direction: warm colors, rounded shapes, inviting typography, and a tone that feels fun and easy to share. It should feel more like a modern branded personality quiz than a formal product survey. The overall experience should still feel premium enough for a coffee brand, but approachable rather than corporate or overly serious.

## Extra Features
- Images on results page: Yes. Each personality result should include an image.
- Icons or emoji in answer options: No.
- Results should feel satisfying and shareable.
- Tone should feel personality-first, not like a direct coffee preference intake form.

## Technical Notes
- Built as a web app in the `quiz-project` workspace.
- Mobile-responsive and easy to use on phones.
- Results should be visually polished and easy to understand.
- The final experience should support a results page that feels worthy of sharing with stakeholders or on social media.
