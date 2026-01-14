import './App.css';
import NavBar from './component/NavBar';
import Music from './component/Music';
import Gallery from './component/Gallery';
import Med from './component/Med';
import Home from './component/Home';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import AppleTv from './component/AppleTv';
import Instagram from './component/Instagram';

function App() {
  return (
    <Router>
      <div>
        <NavBar />
        {/* <AppleTv/> */}
        <Routes>
          <Route path="/Home" element={<Home />} />
          <Route path="/Music" element={<Music />} />
          <Route path="/Gallery" element={<Gallery />} />
          <Route path="/Med" element={<Med />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
