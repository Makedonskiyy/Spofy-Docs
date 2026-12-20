# Install with an agent

Use Codex, Claude or a terminal agent with local file access. Choose the edition you want, then copy the generated prompt into your agent.

## Prepare a request

<!-- picker -->

## Review the choices

1. **Release.** The agent checks GitHub Releases and presents stable tags. Pick the latest for a new installation or the same tag your friends use. The installer verifies the requested tag and the archive digest.
2. **Edition.** Confirm the client. If the chosen ZIP lacks that edition, select another release. No other DLL should be substituted. Without compatible game integration, only the overlay works.
3. **Paths.** Specify the game data folder and the runner executable. Approve a limited search only if needed. The agent checks that your runner accepts x64 DLLs in mods.
4. **Preview.** Check the target path and any conflicting installation. Close the game and runner. Back up the older copy outside mods. Stop on security alerts or hash errors.

## Verify the copy

The agent should report the installed tag, edition and SHA-256. Compare the installed file hash with the report. Use the runner's actual path.

```powershell
Get-FileHash -LiteralPath 'E:\Tools\VODKA\mods\Spofy.dll' -Algorithm SHA256
```

[Read the installation skill](https://github.com/Makedonskiyy/Spofy/blob/main/skills/install-spofy/SKILL.md) or [install manually](INSTALL.md).
