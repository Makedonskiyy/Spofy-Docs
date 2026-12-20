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

From v4.6.1 the Windows client includes the map and names for GTA VI 1.0.2.1. Update and restart the game. With a fresh mods installation, check `mods/Spofy/rvas.json` and `mods/Spofy/names.json`. The v4.6.0 updater replaces only the DLL, so the new DLL also carries fallback game data. Keep a backup of any local overrides.

Open **Overlay only** in the main menu to inspect the connection. In older builds, check `mods/Spofy/spofy_proxy.log`. If you see both `Universal DX12 Mode` and `rvas_loaded=false`, check the game build, edition and loading path. The example map contains zeros.

With compatible integration and the Trainer or Both edition, **Player** contains **God Mode**, **Wipe Heat** and **Never Wanted**. Use **Vehicle → Spawner** to browse vehicles. Online-only builds exclude trainer actions.

## Object editor and flight

Press **F9** by default to enter or exit the object editor. Aim at an object and hold the left mouse button to move it. **Alt + wheel** changes the distance, **Q / E** rotate the object and right-click opens its properties.

To fly as your character, choose **Camera → Noclip Flight**. The toggle key is unassigned by default. Enable control hints to see your current bindings at the bottom of the screen.

## Vehicle pictures and ratings

1. In Spofy 4.6.1 or later, select **Vehicle → Spawner → Download vehicle photos** in Trainer or Both. Spofy downloads [afkarxyz’s optional Menyoo pack](https://github.com/joeplenty/menyoo-dx12/pull/170) from GitHub (5.2 MiB), verifies SHA-256 and enables previews. Highlight a vehicle after the confirmation appears.
2. To install manually, save a compatible ZIP as `mods/Spofy/previews.zip` without extracting it and enable previews. Spofy keeps existing archives. If yours is damaged, close the game and move it to a backup folder before retrying.
3. For individual images, use `mods/Spofy/Previews/vehicles/<16-digit-model-id>.webp`. Press **Ctrl + your open key** to refresh.

Spofy checks exact model IDs. Without artwork the card shows the model information. [GTABase](https://www.gtabase.com/gta-6/vehicles/) ratings are available for selected base models. The speed score is out of 10. Unknown prices are omitted.

## Check a slowdown

In `mods\Spofy\spofy_diagnostics.log`, compare similar periods with menu=true and menu=false. OVERLAY_US measures overlay work in microseconds. GAP_MS measures the interval between frames in milliseconds. Each triple records count, average and maximum. System CPU includes other processes. A single spike does not identify its cause.

## Report a problem

Include the exact Spofy tag, edition, runner version, game build, what you pressed and a short redacted log excerpt in a [GitHub issue](https://github.com/Makedonskiyy/Spofy/issues). Remove personal paths, IPs, invite codes and credentials.
