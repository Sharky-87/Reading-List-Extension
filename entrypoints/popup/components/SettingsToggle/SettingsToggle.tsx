import './SettingsToggle.css'

export function SettingsToggle( {secretMode, onChange}: {secretMode: boolean; onChange: (secretMode: boolean) => void}) {
    return (
        <div className="settings-toggle">
            <label className="settings-toggle-label" htmlFor="switch">Use Secret Mode</label>
            <input 
                className="settings-toggle-switch"
                id="switch" 
                type="checkbox" 
                role="switch" 
                aria-checked={secretMode} 
                checked={secretMode} 
                onChange={(e) => onChange(e.target.checked)}
            />
        </div>
    )

}
