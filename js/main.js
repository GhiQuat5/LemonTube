// Default LemonTube Configurations
const DEFAULT_SETTINGS = {
  adBlocking: true, // Enabled by default
  upgradeThumbnails: false,
  hideLogo: false,
  displayTimePlayer: false,
  displayTimeUI: false,
  removeShortsSubs: false,
  forceMaxResolution: false,
  removeEndScreens: false,
  bypassAccountSelection: false,
  sponsorBlock: true // Enabled by default
};

const MENU_OPTIONS = [
  { key: 'adBlocking', label: 'Enable ad blocking' },
  { key: 'upgradeThumbnails', label: 'Upgrade thumbnail quality' },
  { key: 'hideLogo', label: 'Hide YouTube logo' },
  { key: 'displayTimePlayer', label: 'Display time in video player' },
  { key: 'displayTimeUI', label: 'Display time in UI' },
  { key: 'removeShortsSubs', label: 'Remove Shorts from subscriptions' },
  { key: 'forceMaxResolution', label: 'Force max resolution video playback' },
  { key: 'removeEndScreens', label: 'Remove end screens from video' },
  { key: 'bypassAccountSelection', label: 'Bypass initial account selection on startup' },
  { key: 'sponsorBlock', label: 'Enable SponsorBlock' }
];

let settings = { ...DEFAULT_SETTINGS };
let selectedIndex = 0;
let isMenuOpen = false;

// Load persisted settings from TV LocalStorage
function loadSettings() {
  const saved = localStorage.getItem('lemontube_settings');
  if (saved) {
    try {
      settings = { ...DEFAULT_SETTINGS, ...JSON.parse(saved) };
    } catch (e) {
      console.error('Failed to parse LemonTube settings:', e);
    }
  }
}

// Save active settings state
function saveSettings() {
  localStorage.setItem('lemontube_settings', JSON.stringify(settings));
  applySettings();
}

// Update DOM elements depending on toggled settings
function applySettings() {
  const logo = document.getElementById('yt-logo');
  if (logo) {
    logo.classList.toggle('hidden', settings.hideLogo);
  }

  const uiClock = document.getElementById('ui-clock');
  if (uiClock) {
    uiClock.classList.toggle('hidden', !settings.displayTimeUI);
  }

  const playerClock = document.getElementById('player-clock');
  if (playerClock) {
    playerClock.classList.toggle('hidden', !settings.displayTimePlayer);
  }
}

// Render dynamic menu items
function renderMenu() {
  const container = document.getElementById('menu-items');
  container.innerHTML = '';

  MENU_OPTIONS.forEach((option, index) => {
    const item = document.createElement('div');
    item.className = `menu-item ${index === selectedIndex ? 'selected' : ''}`;

    const label = document.createElement('span');
    label.innerText = option.label;

    const status = document.createElement('span');
    status.innerText = settings[option.key] ? '[ ON ]' : '[ OFF ]';
    status.style.color = settings[option.key] ? '#4caf50' : '#f44336';
    status.style.fontWeight = 'bold';

    item.appendChild(label);
    item.appendChild(status);
    container.appendChild(item);
  });

  // Ensure selected item stays visible in menu scroll
  const selectedEl = container.children[selectedIndex];
  if (selectedEl) {
    selectedEl.scrollIntoView({ block: 'nearest' });
  }
}

// Toggle LemonTube settings menu
function toggleMenu() {
  isMenuOpen = !isMenuOpen;
  const menuEl = document.getElementById('lemontube-menu');
  menuEl.classList.toggle('hidden', !isMenuOpen);

  if (isMenuOpen) {
    renderMenu();
  }
}

// Global Remote Control Keydown Handlers
document.addEventListener('keydown', (e) => {
  const keyCode = e.keyCode;

  // LG Remote Keycodes
  const VK_GREEN = 406;
  const VK_UP = 38;
  const VK_DOWN = 40;
  const VK_ENTER = 13;

  // Toggle overlay on GREEN key
  if (keyCode === VK_GREEN) {
    toggleMenu();
    return;
  }

  // Handle overlay navigation
  if (isMenuOpen) {
    switch (keyCode) {
      case VK_UP:
        if (selectedIndex > 0) {
          selectedIndex--;
          renderMenu();
        }
        break;
      case VK_DOWN:
        if (selectedIndex < MENU_OPTIONS.length - 1) {
          selectedIndex++;
          renderMenu();
        }
        break;
      case VK_ENTER:
        const activeKey = MENU_OPTIONS[selectedIndex].key;
        settings[activeKey] = !settings[activeKey];
        saveSettings();
        renderMenu();
        break;
    }
  }
});

// Real-time clock update handler
function startClocks() {
  setInterval(() => {
    const now = new Date();
    const timeStr = now.toLocaleTimeString();

    const uiClock = document.getElementById('ui-clock');
    const playerClock = document.getElementById('player-clock');

    if (uiClock) uiClock.innerText = timeStr;
    if (playerClock) playerClock.innerText = timeStr;
  }, 1000);
}

// Initializer
window.addEventListener('DOMContentLoaded', () => {
  loadSettings();
  applySettings();
  startClocks();
});
