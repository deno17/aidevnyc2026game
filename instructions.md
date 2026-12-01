# Lights Out: How to Play

> Night shift at the museum: read the clues, dodge the patrol drone, and get the real artifact back to the Lobby before the lights come on.

## Opening the game

Double-click `lights-out.html`, or open it in any browser. You don't need to install anything or log in.

## Goal

Someone swapped the museum's prize artifact for a fake. Find the **real** one and bring it back to the **Lobby** before your **10 moves** run out.

## Your turn

1. **Move:** click a room next to you (blue outline). This costs **1 move**.
2. **Or wait:** click **Wait 1 turn** to stay where you are. This also costs **1 move**.
3. After you act, the **drone** (orange marker) moves one room along its fixed loop:
   **Lobby → Paintings → Courtyard → Photo Room → back to Lobby**

## The drone

- Its **next** room has a **dashed orange outline**, so you can always see where it's going.
- You're caught only if you and the drone **end a turn in the same room**. Passing each other doesn't count.
- If you're caught, the alarm costs you **2 extra moves**.
- The drone starts in a different room each night. Sometimes waiting a turn to let it pass is the best move.

## Finding the real artifact

There are 4 suspects:

| Object | Room |
|---|---|
| Stone Owl | Courtyard |
| Bronze Fish | Courtyard |
| Glass Vase | Design |
| Silver Teapot | Design |

- **Paintings, Sculpture and Photo Room** are marked **?** and each hold a clue.
- Walking into one of these rooms reads its clue, which rules out one fake. It gets crossed off in the **Suspects** list.
- Read all 3 clues and only one suspect is left: that's the real one.
- In the right room, click **Take [object]** in the "This room" box. Taking is free and costs 0 moves.

## Winning and losing

- ✅ **You win** by getting back to the Lobby holding the real artifact.
- ❌ **You lose** by taking a fake (it sets off an alarm) or by running out of moves.

## Reading the screen

| You see | It means |
|---|---|
| Blue outline | You can move there |
| Dashed orange outline | The drone will be there after your turn, so don't end your turn there |
| Orange outline that is also next to you | You can still click it, but the drone is heading there |
| Crossed-out suspect | A clue ruled it out |
| "What changed" box | The top line explains what your last click did |

## Buttons

- **Wait 1 turn:** stay put and let the drone move (costs 1 move).
- **Restart:** replay the same night from the beginning.
- **Next night** (after a game ends): the real object, the clues and the drone's start all change.
- **Retry this night** (after a game ends): try the same night again.

## Walkthrough: Night 1

Reload the page so the top right says **Night 1**.

**At the start:** you're in the **Lobby** with **10 moves**. The drone is in the **Courtyard**, heading to Photo Room next.

| Step | Click | Moves left | What happens |
|---|---|---|---|
| 1 | **Wait 1 turn** | 9 | The drone moves into Photo Room. If you had gone there, it would have caught you. |
| 2 | **Photo Room** | 8 | Clue: *"never held tea"*, so the **Silver Teapot** is crossed out. The drone moves to the Lobby. |
| 3 | **Lobby** | 7 | The drone leaves for Paintings, so you don't meet. |
| 4 | **Paintings** | 6 | Clue: *"no feathers"*, so the **Stone Owl** is crossed out. The drone moves to the Courtyard. |
| 5 | **Sculpture** | 5 | Clue: *"never been underwater"*, so the **Bronze Fish** is crossed out. **Only the Glass Vase is left.** |
| 6 | **Design** | 4 | You're in the room with the vase. |
| 7 | **Take Glass Vase** | 4 | Taking is free. The status line now says *holding Glass Vase*. |
| 8 | **Courtyard** | 3 | The drone is behind you, in Paintings. |
| 9 | **Photo Room** | 2 | The drone moves into the Courtyard, the room you just left. |
| 10 | **Lobby** | 1 | 🎉 **Artifact recovered!** You win with 1 move to spare. |

## Strategy tips

- **The safe way:** read all 3 clues before taking anything. It uses nearly all your moves, so time your route around the drone.
- **The gamble:** skip clues and guess. It saves a lot of moves, but a wrong guess ends the game immediately.
- Watch the dashed orange room before every click.
