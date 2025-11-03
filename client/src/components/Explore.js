import React, { useState, useEffect } from 'react';
import axios from 'axios';

function Explore() {
  const [data, setData] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const result = await axios('https://api.le-systeme-solaire.net/rest/bodies/');
      setData(result.data.bodies);
    };
  
    fetchData();
  }, []);
  
  return (
    <div className="Explore">
      <h1>Explore the Universe</h1>
      {data.map(body => (
        <div key={body.id}>
          <h2>{body.englishName}</h2>
          <p>{body.bodyType}</p>
        </div>
      ))}
    </div>
  );
}

export default Explore;