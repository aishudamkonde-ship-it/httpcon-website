import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ErrorBoundary from './components/ErrorBoundary';

// Pages
import Home from './pages/Home';
import Attend from './pages/Attend';
import Program from './pages/Program';
import CFP from './pages/CFP';
import Community from './pages/Community';
import Sponsors from './pages/Sponsors';
import Board from './pages/Board';
import Archive from './pages/Archive';
import About from './pages/About';
import Contact from './pages/Contact';

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col bg-white dark:bg-dark-bg text-gray-900 dark:text-gray-100 transition-colors duration-300">
        <Navbar />
        <main className="flex-grow">
          <ErrorBoundary>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/attend" element={<Attend />} />
              <Route path="/program" element={<Program />} />
              <Route path="/cfp" element={<CFP />} />
              <Route path="/community" element={<Community />} />
              <Route path="/sponsors" element={<Sponsors />} />
              <Route path="/board" element={<Board />} />
              <Route path="/archive" element={<Archive />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
            </Routes>
          </ErrorBoundary>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
