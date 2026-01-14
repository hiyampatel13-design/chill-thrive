'use client';

import { useState } from 'react';

export default function FounderPage() {
  const [name, setName] = useState('');

  return (
    <div style={{ padding: '2rem' }}>
      <h1>Founder Form</h1>

      <form>
        <input
          type="text"
          placeholder="Founder Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <br /><br />

        <button type="submit">Save Founder Info</button>
      </form>
    </div>
  );
}