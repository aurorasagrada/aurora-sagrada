import React, { useState, useEffect } from 'react';

const JsonTest: React.FC<{ url: string }> = ({ url }) => {
  const [data, setData] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch(url)
      .then(response => {
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        return response.json();
      })
      .then(data => setData(data))
      .catch(error => setError(error.message));
  }, [url]);

  if (error) {
    return <div className="text-red-500">Error: {error}</div>;
  }

  if (!data) {
    return <div className="text-white">Carregando...</div>;
  }

  return <pre className="text-white">{JSON.stringify(data, null, 2)}</pre>;
};

export default JsonTest;
