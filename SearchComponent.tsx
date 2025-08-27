import React, { useState, startTransition } from 'react';

const SearchComponent: React.FC = () => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<string[]>([]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setQuery(value);

    startTransition(() => {
      // Simulate filtering
      const filtered = mockData.filter(item => item.includes(value));
      setResults(filtered);
    });
  };

  return (
    <div>
      <input type="text" value={query} onChange={handleChange} />
      <ul>
        {results.map((r, i) => <li key={i}>{r}</li>)}
      </ul>
    </div>
  );
};

const mockData = ['apple', 'banana', 'grape', 'orange', 'mango'];

export default SearchComponent;