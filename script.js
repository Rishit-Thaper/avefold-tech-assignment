const themeToggle = document.querySelector('.theme-toggle');
const colorPreference = window.matchMedia('(prefers-color-scheme: dark)');
const themeStorageKey = 'rishit-profile-theme';
let selectedTheme;

try {
  selectedTheme = localStorage.getItem(themeStorageKey);
} catch {
  // The theme toggle still works when the browser blocks storage.
}

function applyTheme() {
  const systemTheme = colorPreference.matches ? 'dark' : 'light';
  const theme = selectedTheme === 'dark' || selectedTheme === 'light' ? selectedTheme : systemTheme;

  document.documentElement.dataset.theme = theme;
  themeToggle.setAttribute('aria-pressed', String(theme === 'dark'));
}

themeToggle.addEventListener('click', () => {
  selectedTheme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  applyTheme();

  try {
    localStorage.setItem(themeStorageKey, selectedTheme);
  } catch {
    // Keep the new theme active for the current visit.
  }
});

colorPreference.addEventListener('change', applyTheme);
applyTheme();
themeToggle.hidden = false;

const tabList = document.querySelector('.domain-tabs');
const tabs = Array.from(tabList.querySelectorAll('[role="tab"]'));
const panels = tabs.map((tab) => document.getElementById(tab.getAttribute('aria-controls')));

function selectTab(selectedIndex) {
  tabs.forEach((tab, index) => {
    const selected = index === selectedIndex;
    tab.setAttribute('aria-selected', String(selected));
    tab.tabIndex = selected ? 0 : -1;
    panels[index].inert = !selected;
  });
}

tabs.forEach((tab, index) => {
  const panel = panels[index];
  panel.setAttribute('role', 'tabpanel');
  panel.setAttribute('aria-labelledby', tab.id);
  panel.tabIndex = 0;
  tab.addEventListener('click', () => selectTab(index));

  tab.addEventListener('keydown', (event) => {
    let nextIndex;

    switch (event.key) {
      case 'ArrowRight':
        nextIndex = (index + 1) % tabs.length;
        break;
      case 'ArrowLeft':
        nextIndex = (index - 1 + tabs.length) % tabs.length;
        break;
      case 'Home':
        nextIndex = 0;
        break;
      case 'End':
        nextIndex = tabs.length - 1;
        break;
      default:
        return;
    }

    event.preventDefault();
    selectTab(nextIndex);
    tabs[nextIndex].focus();
  });
});

selectTab(0);
tabList.hidden = false;
