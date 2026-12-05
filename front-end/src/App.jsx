import { useState } from 'react';

function App() {
  const [msg, setMsg] = useState('');

  const askMain = async () => {
    const answer = await window.api.ping();
    setMsg(answer);
  };

  return (
    <div style={{ padding: 40 }}>
      <h1>IPC test</h1>
      <button onClick={askMain}>Ask the main process</button>
      <p>{msg}</p>
    </div>
  );
}

export default App;