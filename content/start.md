# Quick start

Set up Spofy for GTA 6 on Windows x64. Start with your own game files and a separate runner that supports x64 mods.

> **Check compatibility first**<br>
> Public builds ship without an active game address map. If Spofy says **Overlay only**, player actions, vehicle spawning and shared-world play are unavailable. Choosing Both will not change this. [Check your installation](status.md).

## Choose an edition

<!-- picker -->

## Install on Windows

1. **Close the game and runner.** Keep the game data folder with its `.rpf` archives separate from the runner folder.
2. **Open [Releases](https://github.com/Makedonskiyy/Spofy/releases/latest).** Download `Spofy-v…-Windows-x64.zip`. All three client editions for the mods loader are in the full ZIP from v4.6.0. The v4.5.0 mods loader supports Both only.
3. **Extract the ZIP** and run `Install-Spofy.cmd`. Choose your edition and the folder containing the runner executable. For VODKA, use the mods option. Verify other runners support x64 DLLs before installing.
4. **Check the result.** The active DLL belongs at `mods\Spofy.dll`. Preserve the adjacent `mods\Spofy` folder for settings and translations. Avoid installing multiple loaders.

For custom paths, PowerShell and verification, read the [Windows installation guide](INSTALL.md). To install with Codex or Claude, [follow the agent guide](agent.md).

## Open the menu

Press **F7** or **RB / R1 + D-pad down**. If you changed the keyboard shortcut, check `open_key` in `mods\Spofy\spofyConfig.ini`. A value of **36** means **Home**.

Use the arrow keys to navigate, **Enter** to select and **Backspace** to go back. With game integration active, [create a private session](play.md).
