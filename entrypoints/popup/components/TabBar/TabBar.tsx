import type { Tab } from "@/utils/storage";
import './TabBar.css';

const TABS: {id: Tab; label: string}[] = [
    { id: 'backlog', label: 'Backlog' },
    { id: 'in-progress', label: 'In progress' },
    { id: 'completed', label: 'Completed' },
    { id: 'favourites', label: 'Favourites' },
]

export function TabBar({ activeTab, onChange }: {activeTab: Tab, onChange: (tab: Tab) => void }) {
    return (
        <div className="tab-bar" role='tablist'>
            {TABS.map(tab => (
                <button
                    key={tab.label}
                    className="tab-bar-tab"
                    type="button"
                    role="tab"
                    aria-selected = {activeTab === tab.id}
                    onClick={() => onChange(tab.id)}
                >
                    {tab.label}
                </button>
            ))}
        </div>
    )
}
