# Controls and diagnostics

## What opens Spofy?

| Action | Keyboard | Numpad |
|---|---|---|
| Open or close | F7 by default, Home if open_key = 36 | |
| Move through rows | ↑ / ↓ | 8 / 2 |
| Adjust a value | ← / → | 4 / 6 |
| Select | Enter | 5 |
| Back | Backspace | 0 |
| Search the trainer | Ctrl + F | |
| Pin a favourite | Tab | |
| Reload settings | Ctrl + your open key | |

The default controller shortcut is **RB / R1 + D-pad down**. F10 opens VODKA settings. If F7 also changes camera views, assign a different open key in Spofy.

## Why are tabs missing?

Open **Overlay only** in the main menu to inspect the game connection in v4.6.0. In older builds, check `mods\Spofy\spofy_proxy.log`. Seeing `Universal DX12 Mode` and `rvas_loaded=false` together means the menu can render but the game connection is unavailable. The example JSON contains zero values. Renaming it, reinstalling or changing the open key cannot provide a working map.

With compatible integration and the Trainer or Both edition, **Player** contains **God Mode**, **Wipe Heat** and **Never Wanted**. Use **Vehicle → Spawner** to browse vehicles. Online-only builds exclude trainer actions.

## Check a slowdown

In `mods\Spofy\spofy_diagnostics.log`, compare similar periods with menu=true and menu=false. OVERLAY_US measures overlay work in microseconds. GAP_MS measures the interval between frames in milliseconds. Each triple records count, average and maximum. System CPU includes other processes. A single spike does not identify its cause.

## Report a problem

Include the exact Spofy tag, edition, runner version, game build, what you pressed and a short redacted log excerpt in a [GitHub issue](https://github.com/Makedonskiyy/Spofy/issues). Remove personal paths, IPs, invite codes and credentials.
