# Mod Flashlight 🔦

A simple Minecraft Bedrock behavior pack that automatically places a torch in your hand when night falls, and removes it at dawn.

## Features

- Detects day/night cycle automatically
- Places a torch in slot 0 when night begins (tick 13000)
- Only activates if your hand is empty
- Works with multiple players

## Installation

1. Download or clone this repository
2. Copy the `meu_mod` folder to your Minecraft `development_behavior_packs` directory
3. Create or open a world
4. Enable the behavior pack in world settings
5. Enable **GameTest Framework** in experiments

## How it works

The mod listens to every game tick and checks the world time. When it hits night (between tick 13000 and 23000), it gives the player a torch if their main hand is empty.

```js
const isNight = time >= 13000 && time <= 23000;
```

## Requirements

- Minecraft Bedrock Edition
- Scripting API enabled (`@minecraft/server`)

## License

MIT
