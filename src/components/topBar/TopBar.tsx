import { translations } from "../../types/translations";
import { useSettings } from "../../hooks/useSettings";
import { SunIcon, MoonIcon } from "./ThemeIcons";
import "./TopBar.scss";


const TopBar = () => {
    const { theme, language, setTheme, setLanguage } = useSettings();

    const translation = translations[language];

    return (
        <header className="top-bar">
            <div className="top-bar-pill">
                <div className="top-bar-btns" role="group" aria-label="Language">
                    <button
                        type="button"
                        className={language === 'bg' ? 'is-active' : ''}
                        onClick={() => setLanguage('bg')}
                    >
                        BG
                    </button>

                    <button
                        type="button"
                        className={language === 'en' ? 'is-active' : ''}
                        onClick={() => setLanguage('en')}
                    >
                        EN
                    </button>
                </div>

                <div className="top-bar-btns" role="group" aria-label="Theme">
                    <button
                        type="button"
                        className={theme === 'light' ? 'is-active' : ''}
                        onClick={() => setTheme('light')}
                        aria-label={translation.lightTheme}
                    >
                        <SunIcon />
                    </button>

                    <button
                        type="button"
                        className={theme === 'dark' ? 'is-active' : ''}
                        onClick={() => setTheme('dark')}
                        aria-label={translation.darkTheme}
                    >
                        <MoonIcon />
                    </button>
                </div>
            </div>
        </header>
    );
};

export default TopBar;