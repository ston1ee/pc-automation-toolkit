# PC Automation Toolkit

🤖 **A comprehensive desktop automation suite featuring auto-clicker, macro recorder/player, and auto-hotkey functionality built with Electron and Node.js.**

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Platform](https://img.shields.io/badge/platform-Windows%20%7C%20macOS%20%7C%20Linux-lightgrey.svg)
![Node.js](https://img.shields.io/badge/node-%3E%3D16.0.0-green.svg)

## 📋 Features

### 🖱️ Auto Clicker
- **Customizable Click Speed**: Set intervals from 10ms to 10 seconds
- **Multiple Mouse Buttons**: Left, right, or middle click support
- **Click Limiting**: Set specific number of clicks or unlimited
- **Global Hotkeys**: Quick start/stop with F1 (customizable)
- **Real-time Statistics**: Track clicks performed

### 📹 Macro Recorder & Player
- **Record User Input**: Capture mouse movements, clicks, and keyboard input
- **Playback Control**: Adjust playback speed (0.5x to 2x)
- **Repeat Functionality**: Set specific repeats or unlimited loops
- **Action Preview**: View recorded actions with timestamps
- **Global Hotkeys**: F2 to record, F3 to playback (customizable)

### ⌨️ Auto Hotkey
- **Key Spamming**: Rapidly press any key at customizable intervals
- **Key Holding**: Hold down a key continuously
- **Gaming Optimized**: Perfect for games requiring continuous key presses
- **Global Toggle**: F4 hotkey for quick activation (customizable)
- **Real-time Counter**: Track key presses performed

## 🎯 Use Cases

- **Gaming**: Auto-fire, continuous movement, repetitive actions
- **Productivity**: Automate repetitive clicking tasks
- **Testing**: Automated UI testing and stress testing
- **Accessibility**: Assist users with repetitive strain injuries

## 🚀 Quick Start

### Prerequisites
- **Node.js** >= 16.0.0
- **npm** or **yarn**
- **Windows 10/11** (for .exe builds)

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/ston1ee/pc-automation-toolkit.git
   cd pc-automation-toolkit
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Run the application**:
   ```bash
   npm start
   ```

## 🔧 Development Setup

### Project Structure
```
pc-automation-toolkit/
├── src/
│   ├── index.html      # Main application interface
│   ├── styles.css      # Application styling
│   └── app.js          # Core automation logic
├── assets/             # Application assets (icons, etc.)
├── dist/               # Built executables
├── index.js            # Electron main process
├── package.json        # Project configuration
└── README.md          # This file
```

### Available Scripts

- `npm start` - Launch the application in development mode
- `npm run build` - Build executable for current platform
- `npm test` - Run tests (when implemented)

## 📦 Building the Executable (.exe for Windows)

This project can be packaged as a standalone Windows executable using the 'pkg' tool, allowing distribution without requiring Node.js installation.

### Requirements
- Node.js >= 16
- npm or yarn
- Windows machine for testing (or use GitHub Actions for CI/CD builds)

### Step-by-Step Build Process

1. **Clone the repository and navigate to the project root**:
   ```bash
   git clone https://github.com/ston1ee/pc-automation-toolkit.git
   cd pc-automation-toolkit
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Install pkg globally** (if not already installed):
   ```bash
   npm install -g pkg
   ```

4. **Create distribution directory**:
   ```bash
   mkdir dist
   ```

5. **Build for Windows x64**:
   ```bash
   pkg -t node20-win-x64 index.js --output dist/pc-automation-toolkit.exe
   ```
   
   **Alternative build options**:
   - For Linux: `pkg -t node20-linux-x64 index.js --output dist/pc-automation-toolkit-linux`
   - For macOS: `pkg -t node20-macos-x64 index.js --output dist/pc-automation-toolkit-macos`
   - For all platforms: `pkg -t node20-win-x64,node20-linux-x64,node20-macos-x64 index.js`

6. **Quick build using npm script**:
   ```bash
   npm run build
   ```

7. **Run the executable**:
   - Double-click `dist/pc-automation-toolkit.exe` to launch
   - Or run from command line: `./dist/pc-automation-toolkit.exe`

### Build Optimization

**Reduce executable size**:
```bash
# Remove development dependencies before building
npm prune --production

# Use compression (reduces size by 20-30%)
pkg --compress Brotli index.js --output dist/pc-automation-toolkit.exe
```

**Include assets in build**:
The `package.json` already includes asset configuration:
```json
"pkg": {
  "assets": [
    "assets/**/*",
    "src/**/*"
  ],
  "targets": ["node20-win-x64"]
}
```

### Troubleshooting Build Issues

**Common Issues & Solutions**:

1. **Assets missing in executable**:
   - Ensure all static files are listed in `package.json` under `"pkg": { "assets": [...] }`
   - Rebuild after modifying asset configuration

2. **Executable too large**:
   - Run `npm prune --production` before building
   - Remove unnecessary node_modules
   - Use compression: `--compress Brotli`

3. **Build errors**:
   - Ensure no dynamic requires in code (pkg requires static analysis)
   - Check Node.js version compatibility
   - Verify all dependencies are properly installed

4. **Runtime errors**:
   - Test on clean Windows machine without Node.js
   - Check for missing native dependencies
   - Verify file paths are relative, not absolute

## 🎮 Usage Guide

### Auto Clicker
1. Set your desired click interval (milliseconds)
2. Choose mouse button (left/right/middle)
3. Set click count (0 = unlimited)
4. Click "Start Clicking" or press F1
5. Press F1 again or "Stop" to halt

### Macro Recorder
1. Click "Start Recording" or press F2
2. Perform your actions (mouse movements, clicks, keys)
3. Click "Stop Recording" or press F2 again
4. Adjust playback speed and repeat count
5. Click "Play Macro" or press F3

### Auto Hotkey
1. Enter the target key (single character)
2. Choose mode: "Spam Key" or "Hold Key"
3. For spam mode, set the interval
4. Click "Start Auto Hotkey" or press F4
5. Press F4 again or "Stop" to halt

## ⚙️ Configuration

### Global Hotkeys (Customizable)
- **F1**: Toggle Auto Clicker
- **F2**: Toggle Macro Recording
- **F3**: Play Macro
- **F4**: Toggle Auto Hotkey
- **Ctrl+Shift+A**: Show/Hide Application Window

### Performance Settings
- **Mouse Delay**: 2ms (optimized for speed)
- **Keyboard Delay**: 2ms (optimized for speed)
- **Minimum Click Interval**: 10ms
- **Maximum Actions Display**: 10 (in macro list)

## 🛡️ Security & Safety

**Important Notes**:
- This tool can perform automated actions on your system
- Use responsibly and in accordance with terms of service of applications/games
- Some antivirus software may flag automation tools - this is normal
- Always test in safe environments before production use

**Ethical Usage**:
- Don't use for cheating in online games
- Respect application terms of service
- Avoid excessive automation that could harm system performance

## 📝 License

This project is licensed under the MIT License.

## 🐛 Known Issues

- Macro recording is simplified (captures mouse position sampling)
- Some games may block automated input
- Global shortcuts may conflict with other applications
- RobotJS requires native compilation for different platforms

## 🔄 Version History

- **v1.0.0** - Initial release with all core features
  - Auto Clicker with customizable intervals
  - Macro Recorder with playback controls
  - Auto Hotkey with spam/hold modes
  - Global shortcuts and hotkey customization
  - Professional UI with tabbed interface

---

**⚡ Made with ❤️ for productivity and automation enthusiasts**