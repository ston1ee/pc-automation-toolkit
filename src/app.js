const robot = require('robotjs');
const { globalShortcut } = require('electron').remote || require('@electron/remote');

// Application State
const appState = {
    autoClicker: {
        active: false,
        interval: null,
        clickCount: 0
    },
    macroRecorder: {
        recording: false,
        playing: false,
        actions: [],
        startTime: null
    },
    autoHotkey: {
        active: false,
        interval: null,
        keyPresses: 0
    }
};

// DOM Elements
const elements = {};

// Initialize Application
document.addEventListener('DOMContentLoaded', () => {
    initializeElements();
    setupEventListeners();
    setupTabNavigation();
    setupGlobalShortcuts();
    robot.setMouseDelay(2);
    robot.setKeyboardDelay(2);
});

// Initialize DOM Elements
function initializeElements() {
    // Auto Clicker Elements
    elements.clickInterval = document.getElementById('click-interval');
    elements.clickHotkey = document.getElementById('click-hotkey');
    elements.clickButton = document.getElementById('click-button');
    elements.clickCount = document.getElementById('click-count');
    elements.startClicker = document.getElementById('start-clicker');
    elements.stopClicker = document.getElementById('stop-clicker');
    elements.clickerStatus = document.getElementById('clicker-status');
    elements.clicksPerformed = document.getElementById('clicks-performed');
    
    // Macro Recorder Elements
    elements.recordHotkey = document.getElementById('record-hotkey');
    elements.playbackHotkey = document.getElementById('playback-hotkey');
    elements.playbackSpeed = document.getElementById('playback-speed');
    elements.repeatCount = document.getElementById('repeat-count');
    elements.startRecording = document.getElementById('start-recording');
    elements.stopRecording = document.getElementById('stop-recording');
    elements.playMacro = document.getElementById('play-macro');
    elements.clearMacro = document.getElementById('clear-macro');
    elements.macroStatus = document.getElementById('macro-status');
    elements.macroActions = document.getElementById('macro-actions');
    elements.actionList = document.getElementById('action-list');
    
    // Auto Hotkey Elements
    elements.targetKey = document.getElementById('target-key');
    elements.activationHotkey = document.getElementById('activation-hotkey');
    elements.hotkeyMode = document.querySelectorAll('input[name="hotkey-mode"]');
    elements.spamInterval = document.getElementById('spam-interval');
    elements.spamIntervalRow = document.getElementById('spam-interval-row');
    elements.startHotkey = document.getElementById('start-hotkey');
    elements.stopHotkey = document.getElementById('stop-hotkey');
    elements.hotkeyStatus = document.getElementById('hotkey-status');
    elements.keyPresses = document.getElementById('key-presses');
}

// Setup Event Listeners
function setupEventListeners() {
    // Auto Clicker Events
    elements.startClicker.addEventListener('click', startAutoClicker);
    elements.stopClicker.addEventListener('click', stopAutoClicker);
    
    // Macro Recorder Events
    elements.startRecording.addEventListener('click', startRecording);
    elements.stopRecording.addEventListener('click', stopRecording);
    elements.playMacro.addEventListener('click', playMacro);
    elements.clearMacro.addEventListener('click', clearMacro);
    
    // Auto Hotkey Events
    elements.startHotkey.addEventListener('click', startAutoHotkey);
    elements.stopHotkey.addEventListener('click', stopAutoHotkey);
    
    // Mode change for auto hotkey
    elements.hotkeyMode.forEach(radio => {
        radio.addEventListener('change', toggleSpamInterval);
    });
    
    // Hotkey change buttons
    document.getElementById('change-click-hotkey').addEventListener('click', () => changeHotkey('click'));
    document.getElementById('change-record-hotkey').addEventListener('click', () => changeHotkey('record'));
    document.getElementById('change-playback-hotkey').addEventListener('click', () => changeHotkey('playback'));
    document.getElementById('change-activation-hotkey').addEventListener('click', () => changeHotkey('activation'));
}

// Tab Navigation
function setupTabNavigation() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const targetTab = button.getAttribute('data-tab');
            
            // Remove active class from all tabs and buttons
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));
            
            // Add active class to current tab and button
            button.classList.add('active');
            document.getElementById(targetTab).classList.add('active');
        });
    });
}

// Global Shortcuts Setup
function setupGlobalShortcuts() {
    try {
        // Register default shortcuts
        registerShortcut('F1', toggleAutoClicker);
        registerShortcut('F2', toggleRecording);
        registerShortcut('F3', togglePlayback);
        registerShortcut('F4', toggleAutoHotkey);
    } catch (error) {
        console.error('Error setting up global shortcuts:', error);
    }
}

// Register Global Shortcut
function registerShortcut(key, callback) {
    try {
        globalShortcut.register(key, callback);
    } catch (error) {
        console.error(`Failed to register shortcut ${key}:`, error);
    }
}

// Auto Clicker Functions
function startAutoClicker() {
    if (appState.autoClicker.active) return;
    
    const interval = parseInt(elements.clickInterval.value) || 100;
    const maxClicks = parseInt(elements.clickCount.value) || 0;
    const buttonType = elements.clickButton.value;
    
    appState.autoClicker.active = true;
    appState.autoClicker.clickCount = 0;
    
    elements.startClicker.disabled = true;
    elements.stopClicker.disabled = false;
    elements.clickerStatus.textContent = 'Clicking...';
    
    appState.autoClicker.interval = setInterval(() => {
        try {
            robot.mouseClick(buttonType);
            appState.autoClicker.clickCount++;
            elements.clicksPerformed.textContent = `Clicks: ${appState.autoClicker.clickCount}`;
            
            if (maxClicks > 0 && appState.autoClicker.clickCount >= maxClicks) {
                stopAutoClicker();
            }
        } catch (error) {
            console.error('Click error:', error);
            stopAutoClicker();
        }
    }, interval);
}

function stopAutoClicker() {
    if (!appState.autoClicker.active) return;
    
    appState.autoClicker.active = false;
    clearInterval(appState.autoClicker.interval);
    
    elements.startClicker.disabled = false;
    elements.stopClicker.disabled = true;
    elements.clickerStatus.textContent = 'Stopped';
}

function toggleAutoClicker() {
    if (appState.autoClicker.active) {
        stopAutoClicker();
    } else {
        startAutoClicker();
    }
}

// Macro Recorder Functions
function startRecording() {
    if (appState.macroRecorder.recording) return;
    
    appState.macroRecorder.recording = true;
    appState.macroRecorder.actions = [];
    appState.macroRecorder.startTime = Date.now();
    
    elements.startRecording.disabled = true;
    elements.stopRecording.disabled = false;
    elements.playMacro.disabled = true;
    elements.macroStatus.textContent = 'Recording... (Press keys/clicks to record)';
    
    // Start recording mouse and keyboard events
    recordUserInput();
}

function stopRecording() {
    if (!appState.macroRecorder.recording) return;
    
    appState.macroRecorder.recording = false;
    
    elements.startRecording.disabled = false;
    elements.stopRecording.disabled = true;
    elements.playMacro.disabled = appState.macroRecorder.actions.length === 0;
    elements.macroStatus.textContent = 'Recording stopped';
    
    updateActionList();
}

function recordUserInput() {
    // Note: This is a simplified version. In a real implementation,
    // you'd need to use system-level hooks to capture all input events.
    // For now, we'll simulate recording with a placeholder
    if (!appState.macroRecorder.recording) return;
    
    // Simulate recording mouse position every 100ms while recording
    const recordInterval = setInterval(() => {
        if (!appState.macroRecorder.recording) {
            clearInterval(recordInterval);
            return;
        }
        
        try {
            const mouse = robot.getMousePos();
            const action = {
                type: 'mouseMove',
                x: mouse.x,
                y: mouse.y,
                timestamp: Date.now() - appState.macroRecorder.startTime
            };
            appState.macroRecorder.actions.push(action);
        } catch (error) {
            console.error('Recording error:', error);
        }
    }, 100);
}

function playMacro() {
    if (appState.macroRecorder.playing || appState.macroRecorder.actions.length === 0) return;
    
    appState.macroRecorder.playing = true;
    elements.playMacro.disabled = true;
    elements.macroStatus.textContent = 'Playing macro...';
    
    const speed = parseFloat(elements.playbackSpeed.value) || 1;
    const repeatCount = parseInt(elements.repeatCount.value) || 1;
    
    playMacroSequence(speed, repeatCount);
}

function playMacroSequence(speed, repeatCount) {
    let currentRepeat = 0;
    
    function playOnce() {
        appState.macroRecorder.actions.forEach((action, index) => {
            setTimeout(() => {
                try {
                    if (action.type === 'mouseMove') {
                        robot.moveMouse(action.x, action.y);
                    } else if (action.type === 'click') {
                        robot.mouseClick();
                    } else if (action.type === 'key') {
                        robot.keyTap(action.key);
                    }
                } catch (error) {
                    console.error('Playback error:', error);
                }
                
                // Check if this is the last action of the current repeat
                if (index === appState.macroRecorder.actions.length - 1) {
                    currentRepeat++;
                    if (currentRepeat < repeatCount || repeatCount === -1) {
                        if (repeatCount !== -1) {
                            setTimeout(playOnce, 500); // 500ms delay between repeats
                        } else {
                            playOnce(); // Immediate repeat for unlimited
                        }
                    } else {
                        // Finished all repeats
                        appState.macroRecorder.playing = false;
                        elements.playMacro.disabled = false;
                        elements.macroStatus.textContent = 'Playback complete';
                    }
                }
            }, action.timestamp / speed);
        });
    }
    
    playOnce();
}

function clearMacro() {
    appState.macroRecorder.actions = [];
    elements.playMacro.disabled = true;
    elements.macroActions.textContent = 'Actions: 0';
    elements.actionList.innerHTML = '<p class="no-actions">No actions recorded yet</p>';
    elements.macroStatus.textContent = 'Macro cleared';
}

function updateActionList() {
    const actionCount = appState.macroRecorder.actions.length;
    elements.macroActions.textContent = `Actions: ${actionCount}`;
    
    if (actionCount === 0) {
        elements.actionList.innerHTML = '<p class="no-actions">No actions recorded yet</p>';
        return;
    }
    
    const actionHtml = appState.macroRecorder.actions
        .slice(0, 10) // Show only first 10 actions
        .map(action => `
            <div class="action-item">
                <span>${action.type} ${action.x ? `(${action.x}, ${action.y})` : ''}</span>
                <span class="action-time">${action.timestamp}ms</span>
            </div>
        `).join('');
    
    elements.actionList.innerHTML = actionHtml;
    if (actionCount > 10) {
        elements.actionList.innerHTML += '<p class="help-text">... and ' + (actionCount - 10) + ' more actions</p>';
    }
}

function toggleRecording() {
    if (appState.macroRecorder.recording) {
        stopRecording();
    } else {
        startRecording();
    }
}

function togglePlayback() {
    if (!appState.macroRecorder.playing && appState.macroRecorder.actions.length > 0) {
        playMacro();
    }
}

// Auto Hotkey Functions
function startAutoHotkey() {
    if (appState.autoHotkey.active) return;
    
    const targetKey = elements.targetKey.value.toLowerCase() || 'f';
    const mode = document.querySelector('input[name="hotkey-mode"]:checked').value;
    const interval = parseInt(elements.spamInterval.value) || 50;
    
    appState.autoHotkey.active = true;
    appState.autoHotkey.keyPresses = 0;
    
    elements.startHotkey.disabled = true;
    elements.stopHotkey.disabled = false;
    elements.hotkeyStatus.textContent = `${mode === 'spam' ? 'Spamming' : 'Holding'} key: ${targetKey.toUpperCase()}`;
    
    if (mode === 'spam') {
        appState.autoHotkey.interval = setInterval(() => {
            try {
                robot.keyTap(targetKey);
                appState.autoHotkey.keyPresses++;
                elements.keyPresses.textContent = `Key Presses: ${appState.autoHotkey.keyPresses}`;
            } catch (error) {
                console.error('Key press error:', error);
                stopAutoHotkey();
            }
        }, interval);
    } else {
        try {
            robot.keyToggle(targetKey, 'down');
            elements.keyPresses.textContent = 'Key held down';
        } catch (error) {
            console.error('Key hold error:', error);
            stopAutoHotkey();
        }
    }
}

function stopAutoHotkey() {
    if (!appState.autoHotkey.active) return;
    
    const targetKey = elements.targetKey.value.toLowerCase() || 'f';
    const mode = document.querySelector('input[name="hotkey-mode"]:checked').value;
    
    appState.autoHotkey.active = false;
    
    if (mode === 'spam') {
        clearInterval(appState.autoHotkey.interval);
    } else {
        try {
            robot.keyToggle(targetKey, 'up');
        } catch (error) {
            console.error('Key release error:', error);
        }
    }
    
    elements.startHotkey.disabled = false;
    elements.stopHotkey.disabled = true;
    elements.hotkeyStatus.textContent = 'Stopped';
}

function toggleAutoHotkey() {
    if (appState.autoHotkey.active) {
        stopAutoHotkey();
    } else {
        startAutoHotkey();
    }
}

function toggleSpamInterval() {
    const mode = document.querySelector('input[name="hotkey-mode"]:checked').value;
    elements.spamIntervalRow.style.display = mode === 'spam' ? 'flex' : 'none';
}

// Hotkey Change Functions
function changeHotkey(type) {
    const newKey = prompt(`Enter new hotkey for ${type}:`);
    if (newKey) {
        const elementId = `${type}-hotkey`;
        if (type === 'activation') {
            elements.activationHotkey.value = newKey.toUpperCase();
        } else {
            document.getElementById(elementId).value = newKey.toUpperCase();
        }
        
        // Re-register the shortcut
        try {
            globalShortcut.unregister(document.getElementById(elementId).value);
            registerShortcut(newKey, getShortcutFunction(type));
        } catch (error) {
            console.error('Error changing hotkey:', error);
        }
    }
}

function getShortcutFunction(type) {
    switch (type) {
        case 'click': return toggleAutoClicker;
        case 'record': return toggleRecording;
        case 'playback': return togglePlayback;
        case 'activation': return toggleAutoHotkey;
        default: return () => {};
    }
}

// Cleanup on app close
window.addEventListener('beforeunload', () => {
    stopAutoClicker();
    stopRecording();
    stopAutoHotkey();
});