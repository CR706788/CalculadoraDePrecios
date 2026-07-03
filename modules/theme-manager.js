// ============================================
// MÓDULO: Gestor de Tema (Claro/Oscuro)
// ============================================

const THEME_KEY = 'theme';
const DARK_CLASS = 'dark';
const LIGHT_CLASS = 'light';

const ThemeManager = {
    toggleSwitch: null,
    themeText: null,
    
    init(elements) {
        this.toggleSwitch = elements.toggleSwitch;
        this.themeText = elements.themeText;
        
        this._applySavedTheme();
        this._setupEventListeners();
        this._watchSystemPreference();
    },
    
    _applySavedTheme() {
        const savedTheme = localStorage.getItem(THEME_KEY);
        
        if (savedTheme) {
            this._setTheme(savedTheme);
        } else {
            const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
            this._setTheme(prefersDark ? DARK_CLASS : LIGHT_CLASS);
        }
    },
    
    _setTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem(THEME_KEY, theme);
        
        const isDark = theme === DARK_CLASS;
        this.toggleSwitch.checked = isDark;
        this.themeText.textContent = isDark ? 'Modo oscuro' : 'Modo claro';
    },
    
    _setupEventListeners() {
        this.toggleSwitch.addEventListener('change', (e) => {
            const newTheme = e.target.checked ? DARK_CLASS : LIGHT_CLASS;
            this._setTheme(newTheme);
        });
    },
    
    _watchSystemPreference() {
        window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (event) => {
            if (!localStorage.getItem(THEME_KEY)) {
                const newTheme = event.matches ? DARK_CLASS : LIGHT_CLASS;
                this._setTheme(newTheme);
            }
        });
    }
};

export default ThemeManager;