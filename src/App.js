
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'; // Import Router, Routes, and Route
import './App.css';

import Navbar from './Components/Navbar';
import Home from './Pages/Home';
import Influencers from './Pages/Influencers';

function App() {
  return (
    <Router> {/* Router should wrap all routes and any components that use routing */}
      <div className='bg-#000000 text-#FEFEFD'>
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            {/* Add more routes here as needed */}
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
