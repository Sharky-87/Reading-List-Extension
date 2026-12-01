export function SettingsToggle( {secretMode, onChange}: {secretMode: boolean; onChange: (secretMode: boolean) => void}) {
    return (
        <div>
            <label htmlFor="switch">Use Secret Mode</label>
            <input 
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
