import { useContext } from "react"
import { SettingsContext } from "../contexts/SettingsContext"


export const useSettings = () => {
    const settingsContext = useContext(SettingsContext);

    if (settingsContext === undefined) {
        throw new Error("useSettings must be used within a SettingsProvider");
    }

    return settingsContext;
}