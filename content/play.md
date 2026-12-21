# Play with friends

> Shared play requires compatible game integration and either Both or Online on every PC. If only the overlay appears, [check the game connection](status.md).

## Try co-op on one PC

In a build from main with Online, press **F5** or hold **RB/R1** and press **D-pad right**. Leave any active session, stand on a flat street with room around you and select **Play → Solo co-op test**.

The simulated player circles the starting point. If a vehicle is available, the player alternates between running and driving every 12 seconds. **Pause packets for 4 s** interrupts the local exchange. Watch the status return to **On foot** or **Driving**. Choose **Stop solo test** to close the session.

This uses one game instance and a local UDP peer. Test the internet route and the second player's view with a friend.

## Create a session

Use the same Spofy release on all PCs. Open **Online → Play**, set your display name and lobby name, choose the party size and leave **Public Lobby** off. Select **Host Free Roam** to explore. For story mode, choose **Host Story Co-Op**. Share the current code privately.

<!-- gallery -->

## Join by code

Open **Play → Join by Code** and paste the invitation with **Ctrl + V**. Enter the password if prompted. Wait for synchronization to finish. Check the player list once connected.

## Fix a failed join

- **Room not found** — ask the host for a fresh code. Confirm the session is still running.
- **Access denied** — check the password and the host's session policy.
- **Timeout** — check both connections and the relay region. If you use a custom relay, both parties need the same endpoint.
- **High ping** — compare the route for both players. A short code needs a lookup service. Direct UDP may work after discovery, otherwise a relay can forward the traffic.

A [dedicated server](DEDICATED_SERVERS.md) runs independently of the first player. A [relay](RELAY_HOSTING.md) helps with connections while a player still hosts the session.
