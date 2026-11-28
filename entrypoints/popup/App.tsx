import { useState } from 'react';

import './App.css';

function App() {
  const [message, setMessage] = useState('');

  const handleAdd = async() => {
    const [tabInfo] = await browser.tabs.query({active: true, currentWindow: true })
    const url = tabInfo?.url

    if (!url || !(url.startsWith('http://') || url.startsWith('https://'))) {
      setMessage("This page can't be saved.")
      return;
    }

    const result = await addArticle({
      id: Date.now(),
      url,
      title: tabInfo.title ?? url,
      addedAt: Date.now()
    });

    setMessage(result.error ?? 'Added to reading list.');
  }

  return (
    <>
      <h1>Reading List</h1>
      <div className="card">
        <button type="button" onClick={handleAdd}>
          Add to reading list
        </button>
        {message && <p>{message}</p>}
        <p>
          Edit <code>src/App.tsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the WXT and React logos to learn more
      </p>
    </>
  );
}

export default App;

