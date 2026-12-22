# Version 0.2.0 Update - 22.12.2026

<b>
Hello Settlers!

Version **0.2.0** brings a huge visual and usability leap to **Tiny Settlement Conquests**! Explore our brand-new interactive **3D Main Menu**, play in **German or English**, enjoy a complete **in-game 3D model overhaul** across our themed board skins, and expand your strategy with **Development & Special Cards**. Here’s everything that’s new!
</b>

## New Features

### New 3D Main Menu
The static 2D parallax menu has been replaced by a living, interactive **Three.js low-poly 3D Home Island**:
- **Menu Destinations as 3D Landmarks**: Smooth camera flights and clickable 3D hotspots connect every area of the game—the **Map Table** (Lobby & Map Selection with a 3D miniature island preview), **Cartographer’s Workshop** (Map Editor), **Market Stall** (Shop with live theme previews), **Harbor & Lighthouse** (Multiplayer), **Notice Trunk** (Updatelog parchment with version switcher and section tabs), and **Town Gate** (Login).
- **Lively Atmosphere & Cloud Transition**: Swaying wheat fields, grazing sheep, a spinning windmill, drifting clouds (including the flying sheep Easter egg), circling wildlife, and a seamless **cloud-descent transition** straight onto the game board.
- **Equipped Theme & Time of Day**: The 3D main menu automatically reflects your currently active board skin and supports switching between **Day**, **Sunset**, **Night**, and **Realtime** (synced to your local clock).
- **Graphics Quality & Accessibility**: Includes **Auto**, **High**, **Medium**, and **Low** 3D quality modes, full `prefers-reduced-motion` support, and a graceful fallback when WebGL is unavailable.

### Multi-Language Support (English & German)
**Tiny Settlement Conquests** is now fully localized in **English (EN)** and **German (DE)**:
- **Complete UI Translation**: Menus, lobby, match settings, map editor, shop, multiplayer, action history, trade dialogs, and the in-game HUD are available in both languages.
- **Instant Language Switcher**: Switch between English and German anytime; your selection is saved automatically.

### In-Game 3D Model Overhaul
We completely reworked and upgraded our in-game 3D building models across themed skins:
- **Redesigned Settlements & Cities**: Richly detailed low-poly architecture for **Volcano**, **Sakura**, **Halloween**, **Candy World**, **Atlantis**, **Cyberpunk**, **Autumn**, and **Egypt**—complete with themed roofs, framed windows, doors, decorative details, and custom chimney smoke anchors.
- **Warm Dusk & Night Lighting**: Overhauled windows and lanterns dynamically light up at sunset and night using shared day/night materials.
- **Consistent Ghost Previews & Batching**: Unified skin builder utilities and shared material caching deliver crisp silhouettes, cleaner placement previews, and better rendering efficiency.

### Development Cards & Special Cards
Add new tactical depth to both Singleplayer and Multiplayer matches:
- **Development Cards**: Purchase and play **Knight**, **Road Building**, **Year of Plenty**, **Monopoly**, and **Victory Point** cards using the new development card panel and resource picker.
- **Special Cards**: Claim **+2 Victory Points** for holding the **Longest Road** (5+ connected roads) or **Largest Army** (3+ played Knights), tracked automatically in the HUD and action history.

## Improvements & Performance

- **Adaptive 3D Menu Performance**: Added frame-paced adaptive resolution and quality scaling so the 3D main menu stays smooth across different devices.
- **Smarter Preview & Route Loading**: Shared WebGL snapshot rendering with an offscreen render gate prevents map and skin previews from stuttering active camera flights, while idle preloading fetches sub-pages once the menu settles.
- **Multiplayer & Server Stability**: Added server-side turn timers, improved player state visibility, lobby management hardening, and expanded security protections.

## Planned

Here’s what we’re working on next:
- Ambient sound effects and background audio for the 3D Home Island and matches.
- Additional gameplay polish, balance adjustments, and community-requested improvements.

Thank you for being part of the **Tiny Settlement Conquests** community! Feedback, bug reports, and ideas are always welcome. Happy settling!

<b>Your Tiny Settlement Conquests Team</b>

# Version 0.1.1 Update - 21.12.2026

<b>
Hello Settlers!

Version **0.1.1** is our biggest update yet for **Tiny Settlement Conquests**! We rebuilt the game board on a brand-new 3D render engine, added Multiplayer and a built-in Map Editor, expanded core gameplay with harbors and the robber, and delivered major performance and stability improvements. Here’s everything that’s new!
</b>

## New Features

### New 3D Render Engine
The game board has moved to a brand-new interactive **Three.js / WebGL** low-poly 3D engine:
- **Lively 3D Islands**: Animated water and themed surfaces, beaches, coastlines, harbors, terrain props, settlements, cities, and roads.
- **Interactive Camera**: Smooth orbit controls with damping, zoom limits, and responsive resizing.
- **Day / Night Cycle**: Switch the atmosphere anytime between **Day**, **Sunset**, **Night**, and **Auto**.

### 10 Visual Board Themes & In-Game Shop
Customize the entire look of your board across 10 themes with live 3D previews, custom terrain, buildings, robber models, and weather effects:
- **Classic**, **Christmas**, **Volcano**, **Sakura**, **Halloween**, **Candy World**, **Atlantis**, **Cyberpunk**, **Autumn**, and **Egypt**.
- **Singleplayer**: All themes are unlocked by default.
- **Multiplayer**: Unlock themes in the Shop using tokens earned from matches (**1 Victory Point = 1 Token**).

### Multiplayer *(Server Edition)*
Play online with friends via our new Rust-powered backend and real-time WebSocket sync:
- **Online Lobbies**: Create or join rooms for **2–6 players**, customize match rules, and choose preset or saved custom maps.
- **Bots & Lobby Controls**: Fill open seats with **AI bots**, use ready checks, and manage rooms with host controls (settings, kick players, close room).
- **In-Game Chat & Accounts**: Communicate directly during matches, with user accounts, role badges (Moderator / Admin), and match rewards.

*Note: The Singleplayer Web Beta remains completely playable in your browser with no account or server required.*

### Built-in Map Editor & Preset Maps
Design and play your own custom islands right inside the game:
- **Map Editor**: Build hex maps from **5×5** up to **15×15** with click-and-drag terrain painting (right-click to paint water), manual or random number tokens, one-click randomize/clear, live land/desert/water counters, save/reload, and **Save & Play**.
- **5 Preset Maps**: **Classic Island**, **Twin Islands**, **Caldera Ring**, **Grand Archipelago**, and **Compact Atoll**.

### Expanded Gameplay & UI
- **Harbors**: Build along coastal **3:1 generic** and **2:1 resource-specific** harbors to automatically unlock better bank exchange rates.
- **Robber Mechanic**: Rolling a **7** lets you move the robber to block tile production and steal a random resource from an adjacent opponent.
- **Match Settings**: Configure victory point goals, dice roll timer, turn timer, and resource yield multiplier (**1× / 2× / 3×**).
- **Action History & Standings**: Follow recent moves in the collapsible action log and review final standings after victory, including an option to inspect the finished board.

## Improvements & Performance

- **Draw Call Reduction**: Static 3D meshes (terrain props, buildings, and harbors) are now merged by material for significantly smoother rendering.
- **GPU & Loop Optimizations**: Capped device pixel ratio (up to `1.5×`), on-demand shadow map updates, throttled building-state polling, and proper disposal of textures and geometries when updating the board.
- **Architecture Upgrade**: Upgraded to **Angular 19** and refactored game state from legacy stores to **Signal stores** for cleaner and more responsive UI updates.

## Bug Fixes

- Fixed missing resources and re-enabled state synchronization.
- Fixed the broken map preview in the lobby.
- Fixed dynamic canvas resizing on window resize, image preloading, and map route guarding.
- Improved multiplayer bot runner reliability, lobby handling, and WebSocket stability.

## Planned

Here’s what we’re working on next:
- Further balance tweaks, visual polish, and multiplayer refinements based on beta feedback.
- Multi-language support and continued performance tuning across larger maps.

Thank you for being part of the **Tiny Settlement Conquests** community! Feedback, bug reports, and ideas are always welcome. Happy settling!

<b>Your Tiny Settlement Conquests Team</b>

# Version 0.1.0 Update - 25.11.2024

<b>
Hello Settlers!

We’re thrilled to present the latest update for **Tiny Settlement Conquests**. Version **0.1.0** introduces exciting new features and improvements to enhance your gameplay experience. Here’s what’s new!
</b>

<h1 id="new-features">New Features</h1>

### New Menu
Our main menu has received a stylish upgrade! The new parallax effect adds a modern and dynamic touch, making the game more visually engaging.
<img src='assets/updates/img/main-menu.png'>

### Settings Page
We’ve added a settings page to give you more control over your games:
- **Player Count**: Adjust the number of players (currently bots only).  
- **Map Selection**: Choose your preferred map for your next adventure.
<img src='assets/updates/img/lobby.png'>

### Trading Feature
Trading is here! You can now:
- **Trade with the bank** to optimize your resource management.
- **Negotiate deals with other players** for strategic advantages.

<img src='assets/updates/img/trades.png'>


## Bug Fixes

We’ve also been hard at work resolving issues. Here’s a selection of what’s been fixed:
- Stability issues have been addressed for smoother gameplay.
- Minor bugs in resource management and UI interactions are now resolved.


## Planned

Here’s a sneak peek at what’s planned for the next update:
- **Game UI Overhaul**: We aim to make the interface even more intuitive and visually appealing.
- **Map Editor**: Create and share your own maps with the community.
- **New Gameplay Mechanic**: Use the robber to steal from other players and gain a strategic edge.


Thank you for being part of the **Tiny Settlement Conquests** community! We look forward to your feedback and ideas for future updates. Until next time, happy settling!

<b>Your Tiny Settlement Conquests Team</b>
