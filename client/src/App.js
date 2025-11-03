import React from 'react';
import './App.css';
import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';

import Home from './components/Home';
import Explore from './components/Explore';
import TimeTravel from './components/TimeTravel';

function App() {
  return (
    <Router>
      <div className="App">
        <Switch>
          <Route exact path="/" component={Home} />
          <Route path="/explore" component={Explore} />
          <Route path="/timetravel" component={TimeTravel} />
        </Switch>
      </div>
    </Router>
  );
}

export default App;