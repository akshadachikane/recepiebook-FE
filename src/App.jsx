import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import StatesPage from './pages/StatesPage';
import StateDetailPage from './pages/StateDetailPage';
import RecipePage from './pages/RecipePage';
import SearchPage from './pages/SearchPage';
import './App.css';

function App() {
    return (
        <Router>
            <div className="app">
                <Navbar />
                <main className="main-content">
                    <Routes>
                        <Route path="/" element={<HomePage />} />
                        <Route path="/states" element={<StatesPage />} />
                        <Route path="/state/:id" element={<StateDetailPage />} />
                        <Route path="/recipe/:dishId" element={<RecipePage />} />
                        <Route path="/search" element={<SearchPage />} />
                    </Routes>
                </main>
                <Footer />
            </div>
        </Router>
    );
}

export default App;
