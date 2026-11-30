import { useState } from 'react';

import './App.css';
import { ReadingList } from './components/ReadingList/ReadingList';
import { normaliseUrl } from '@/utils/urls';
import { SettingsToggle } from './components/SettingsToggle/SettingsToggle';

function App() {
  const [message, setMessage] = useState('');
  const [secretMode, setSecretMode] = useState(false)

  const handleAdd = async() => {
    const [tabInfo] = await browser.tabs.query({active: true, currentWindow: true })
    const url = tabInfo?.url
    console.log([tabInfo])

    if (!url || !(url.startsWith('http://') || url.startsWith('https://'))) {
      setMessage("This page can't be saved.")
      return;
    }

    const cleanUrl = normaliseUrl(url)

    const result = await addArticle({
      id: Date.now(),
      url: cleanUrl,
      title: tabInfo.title ?? url,
      favIconUrl: tabInfo?.favIconUrl ?? '',
      addedAt: Date.now()
    });

    setMessage(result.error ?? 'Added to reading list.');
  }

  return (
    <>
    <SettingsToggle secretMode={secretMode} onChange={setSecretMode} />
      <h1>Reading List</h1>
      <div className="card">
        <button type="button" onClick={handleAdd}>
          Add to reading list
        </button>
        {message && <p>{message}</p>}
      </div>
      <ReadingList secretMode={secretMode} />
      <p className="read-the-docs">
        Thanks for using my extension!
      </p>
    </>
  );
}

export default App;

