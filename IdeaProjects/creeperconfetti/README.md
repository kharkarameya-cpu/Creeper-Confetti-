# Creeper Confetti

Creeper Confetti is a Spigot/Paper Minecraft plugin that transforms creeper explosions into a festive display of colorful confetti and fireworks, preventing any block damage.

## Features

- **Confetti Explosions**: When a creeper explodes, it will no longer destroy blocks. Instead, it will create a vibrant burst of multi-colored dust particles.
- **Festive Fireworks**: In addition to confetti, the explosion site will also be adorned with a shower of firework particles, adding to the celebratory effect.
- **No Block Damage**: Enjoy the spectacle without worrying about your builds being destroyed. All block damage from creeper explosions is prevented.

## How it Works

The plugin listens for `EntityExplodeEvent` events. If the exploding entity is a Creeper, it clears the list of affected blocks (preventing damage) and then spawns a variety of `Particle.DUST` particles with random colors and `Particle.FIREWORK` particles at the explosion's location.

## Installation

1. Download the latest `creeperconfetti-1.0-SNAPSHOT.jar` from the [releases page](https://github.com/kharkarameya-cpu/Creeper-Confetti-/releases) (or build it yourself).
2. Place the `creeperconfetti-1.0-SNAPSHOT.jar` file into your server's `plugins` folder.
3. Restart your Minecraft server.

## Usage

Once installed and enabled, the plugin will automatically convert all creeper explosions into confetti and firework displays. There are no commands or configurations needed.

## Building from Source

If you wish to build the plugin from source, you will need Maven and a Java Development Kit (JDK 8 or higher).

1. Clone the repository:
   ```bash
   git clone https://github.com/kharkarameya-cpu/Creeper-Confetti-.git
   cd Creeper-Confetti-
   ```
2. Build the project using Maven:
   ```bash
   mvn clean package
   ```
   The compiled `.jar` file will be located in the `target/` directory.

## Contributing

Feel free to open issues or pull requests on the [GitHub repository](https://github.com/kharkarameya-cpu/Creeper-Confetti-) if you have suggestions, bug reports, or want to contribute.

## License

This project is licensed under the MIT License - see the LICENSE file for details.
