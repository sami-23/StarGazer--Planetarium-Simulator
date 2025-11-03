import React, { useState } from 'react';

function TimeTravel() {
  const [date, setDate] = useState('');

  const handleChange = (e) => {
    setDate(e.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // function to fetch sky data based on time
    // omitted for brevity
  };

  return (
    <div className="TimeTravel">
      <h1>Time Travel Mode</h1>
      <form onSubmit={handleSubmit}>
        <label>
          Date:
          <input type="date" value={date} onChange={handleChange} />
        </label>
        <button type="submit">See the Sky</button>
      </form>
    </div>
  );
}

export default TimeTravel;