# Sprinkler Truck - 3D Endless Runner Game

A browser-based 3D endless runner game built with React, Three.js, and React-Three-Fiber.

## Game Overview

Control a sprinkler truck and clean the road by spraying water, but be careful not to hit pedestrians! Build combos by continuously spraying and try to get the highest score possible.

## Tech Stack

- **Core**: React (Functional Components, Hooks)
- **3D Engine**: Three.js via @react-three/fiber
- **Helpers**: @react-three/drei (PerspectiveCamera, etc.)
- **State Management**: Zustand
- **Build Tool**: Vite
- **Language**: TypeScript

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open http://localhost:5173/ in your browser.

### Build

```bash
npm run build
```

## Project Structure

```
src/
├── components/
│   ├── GameLogic.tsx        # Main game loop, controls, collision detection
│   ├── Pedestrian.tsx       # Individual pedestrian component
│   ├── PedestrianManager.tsx # Spawning and managing pedestrians
│   ├── Road.tsx             # Endless scrolling road system
│   ├── Scene.tsx            # Main 3D scene setup with camera and lighting
│   ├── Truck.tsx            # Player's truck with water spray effects
│   ├── UI.tsx               # Game UI overlay (menu, HUD, game over)
│   └── UI.css               # Styling for UI components
├── store/
│   └── gameStore.ts         # Zustand store for game state
├── App.tsx                  # Main app component
├── App.css                  # App styling
├── index.css                # Global styles
└── main.tsx                 # Entry point
```

## Game Design

### Perspective & Visuals

- **POV**: Third-Person (Chase View)
- **Camera**: Positioned behind and above the truck at [0, 5, 10]
- **Truck**: Visible to the player, constructed from primitive shapes
- **Environment**: Endless procedurally generated road with sidewalks at x: -3 and x: 3

### Core Mechanics

#### Controls
- **Left Arrow / A**: Activate left sprayer
- **Right Arrow / D**: Activate right sprayer
- Release key to stop spraying

#### Visual Feedback
- Blue water particles emit from active sprayers
- Water spray planes extend from the truck sides
- Pedestrians turn red with water splash effects when hit

#### NPCs (Pedestrians)
- Spawn randomly on left or right sidewalks
- Move toward the camera at game speed
- Simple capsule-based character models

### Game Logic & Scoring

#### Cleanliness Score (Reward)
- **+10 points** for every 100ms water is running (without hitting pedestrians)
- **Combo System**: Water running for >3 seconds activates **2x score multiplier**
- Combo resets when you stop spraying or hit a pedestrian

#### Penalties
- **The "Soaked" Strike**: Hitting a pedestrian adds a strike
- Scoring pauses for 2 seconds after hitting a pedestrian
- **Game Over**: 3 strikes ends the game

#### Collision Detection
- Checks if pedestrian is in truck's Z-range ([-2, 2])
- Detects if active sprayer matches pedestrian's side
- Marks pedestrian as hit and triggers penalties

### Difficulty Progression

#### Speed Ramping
- **Initial Speed**: 10 units/second
- **Increase**: 5% every 10 seconds
- Formula: `speed = 10 * (1.05 ^ floor(gameTime / 10))`

#### Spawn Rate
- **Initial**: 1 pedestrian every 2 seconds
- **Final**: 1 pedestrian every 0.8 seconds
- Gradually reduces over 60 seconds

## Component Architecture

### State Management (Zustand Store)

The `gameStore.ts` manages:
- **Game State**: isGameStarted, isGameOver, isPaused
- **Controls**: isLeftSpraying, isRightSpraying
- **Scoring**: score, strikes, comboTimer, scoreMultiplier
- **Difficulty**: gameSpeed, spawnRate, gameTime
- **Entities**: pedestrians array with positions and hit states

### Game Loop (useFrame)

Located in `GameLogic.tsx`, handles:
1. **Input**: Keyboard event listeners for controls
2. **Timing**: Game time tracking and combo timer updates
3. **Scoring**: Award points every 100ms when spraying
4. **Difficulty**: Update speed and spawn rate every 10 seconds
5. **Collision**: Check for pedestrian hits each frame

### Rendering Pipeline

1. **Scene.tsx**: Sets up Canvas, Camera, Lights, and Fog
2. **Truck.tsx**: Renders player truck with animated water sprays
3. **Road.tsx**: Creates scrolling road with 3 segments for seamless loop
4. **PedestrianManager.tsx**: Spawns and renders all pedestrians
5. **UI.tsx**: Overlays game menus and HUD on top of 3D scene

## Game Design Document Reference

### Mathematical Systems

#### Score Calculation
```
basePoints = 10 (per 100ms)
finalPoints = floor(basePoints * scoreMultiplier)
scoreMultiplier = comboActive ? 2 : 1
```

#### Collision Range
```
truckZRange = [-2, 2]
collision = pedestrian.z in range AND
            pedestrian.side == activeSprayer.side
```

#### Difficulty Scaling
```
speedMultiplier = 1.05 ^ floor(gameTime / 10)
newSpeed = 10 * speedMultiplier

spawnProgress = min(gameTime / 60, 1)
newSpawnRate = 2.0 - (2.0 - 0.8) * spawnProgress
```

## Features

- ✅ Third-person chase camera
- ✅ Visible truck with water spray effects
- ✅ Endless scrolling road system
- ✅ Random pedestrian spawning
- ✅ Collision detection
- ✅ Combo system with 2x multiplier
- ✅ Strike system (3 strikes = game over)
- ✅ Difficulty progression (speed & spawn rate)
- ✅ Score pause penalty for hitting pedestrians
- ✅ Visual feedback for water sprays and hits
- ✅ Responsive UI with start menu and game over screen

## Future Enhancements

- Add sound effects and background music
- Implement particle systems for better water spray effects
- Add power-ups (shields, slow-mo, bonus points)
- Include different truck models and skins
- Add environmental obstacles (traffic cones, barriers)
- Implement online leaderboards
- Add mobile touch controls
- Create different game modes (time trial, survival)

## License

MIT

## Credits

Built with ❤️ using React, Three.js, and React-Three-Fiber
