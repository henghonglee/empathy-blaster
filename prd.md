Perfect — here’s a combined PRD + Storyboard Document so your developer/designer has everything in one place.

Product Requirements Document (PRD) + Game Flow Storyboard
Game Title (working): Empathy Blaster
 Use Case: Company roadshow booth game to reinforce empathy training in a fun, fast-paced way.

1. Objective
Players pilot a spaceship for 30 seconds. The goal is to shoot empathy words (+3 points) and avoid trigger words (–2 points). The game speeds up near the end to increase excitement. Final score and rank are shown, and players can add their name/team name to the leaderboard. Players who score ≥10 points win Empathy Merchandise.

2. Target Platform
Browser-based game.


Runs on laptops and touchscreen displays.


Optimized for Chrome & Edge.



3. Core Gameplay
Duration: 30 seconds per round.


Mechanics:


Floating words appear (like asteroids).


Tap (touchscreen) or click (mouse) to shoot.


Empathy words: +3 points.


Trigger words: –2 points.


Difficulty curve:


First 23 seconds: moderate speed.


Last 7 seconds: spawn rate and speed increase.



4. Scoring & Success Criteria
Score = total points.


Leaderboard: Player sees rank, then chooses to enter Name/Team Name/Anonymous.


Prize eligibility: Score ≥10 points.



5. UI/UX Design
Theme: Space arcade style.


Colors: Deep Carmine Pink (#A9203E) and Black (#000000).


Font: Open Sans.


Visuals: Floating neon-style words, spaceship reticle for aiming.


Feedback:


Hit empathy word = flash pink + chime.


Hit trigger word = dark flash + buzz.



6. Audio
Background: Energetic, space-themed loop.


Laser blast when shooting.


Positive chime for correct hits.


Negative buzz for incorrect hits.


Rising “mission complete” sound at end.



7. Leaderboard
Stores top scores with Name/Team/Anonymous.


Displays top 10 after each round.


Resettable by booth manager.



8. Technical Requirements
Responsive design for laptop & touchscreen.


Simple word bank system (to be uploaded later).


Local leaderboard storage (no internet required).


Easy reset function for event staff.



Storyboard (Game Flow)

Screen 1: Intro Screen
Background: Black space with glowing pink stars.


Title (large, center): Empathy Blaster


Instruction text:
 “Shoot empathy words (+3), avoid trigger words (–2).
 Don’t overthink — trust your instinct!
 You have 30 seconds.”


Button: “🚀 Launch Game” (Deep Carmine Pink, rounded, glowing).


Music: Starts here (space background loop).



Screen 2: Gameplay
Background: Space field (moving starfield effect).


Floating words: “Word 1,” “Word 2,” etc. drifting across screen in random patterns.


Player control:


Tap or click to fire laser beam.


Reticle styled as spaceship target in Carmine Pink.


Score display: Top-right corner, white text with pink outline.


Timer: Top-left corner, countdown from 30 → 0.


Difficulty:


0–23s: medium pace.


Last 7s: faster spawn + faster movement.


Audio: Laser blasts, hit effects.



Screen 3: Game End
Background: Space slows down, stars fade.


Center text:


“Mission Complete!”


“Your Score: XX” (big glowing pink).


“Your Rank: #Y” (smaller below score).


Prompt:
 “Enter your Name / Team Name, or choose Anonymous:”
 [Text box + “Submit” button].


After submit: Player sees leaderboard.



Screen 4: Leaderboard
Background: Space-themed, scrolling stars.


Title: “Top Empathy Pilots”


Table: Top 10 names + scores, ranked.


Player’s score highlighted in pink if in top 10.


Footer text:
 “To claim your prize, tell the booth manager: I speak empathy.”



Screen 5: Reset / Idle State
Loops back to Intro Screen after 10 seconds idle.



9. Winning Criteria & Rewards
≥10 points = Eligible for Empathy Merchandise.


Booth manager checks score screen and validates with player saying “I speak empathy.”



✅ This doc gives your developer both the rules & requirements (PRD) and the screen-by-screen storyboard for direct implementation.
Would you like me to also create a wireframe sketch (layout mock-up) of each screen in simple boxes/text so your designer can immediately see the structure?



Revision 1 

I am not uploading data base today. This is just a prototype. Come up with some random words
In the entire 30 seconds, now only 1 word show up. Please have like 4-5 words on the screen on the same time, and it takes about 3 seconds for the word to drop from top to bottom. 
There is no space ship to shoot from there is no shooting action going on now. The space ship should be continuously shooting. The ship needs to shoot at the target for at least 0.5 seconds to complete the shoot. 
There needs to be instant feedback on whether the words being shot is trigger words or empathy words. 
Show score on ranking board
Option to access the leaderboard from the home page
When prompting to enter name/team name, drop anonymity, just prefilled “name/team name” greyed out, and make it obvious that this is to be filled
The instruction is too low of a contrast from the screen now. 
Use open sans font
At the end of the game, there should be words in two buckets - empathy and trigger words on the screen as of the “correct answer reveal”, which ones they got it right or wrong, so people can learn about it. And say something like ask the booth manager for clarification. 



Publish
Database 
Content editing 






