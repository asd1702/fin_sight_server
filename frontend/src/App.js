// App.js
import { Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import Header from './components/news/Header';
import Home from './pages/Home';
import SearchResults from './pages/SearchResults';
import Search from './pages/Search';
import NewsDetail from './pages/NewsDetail';
import CategoryNav from './components/news/CategoryNav';
import Explore from './pages/Explore';

function App() {
  const navigate = useNavigate();
  const location = useLocation();

  const handleSearch = (query) => {
    navigate(`/search/${query}`); 
  };

  const isExplore = location.pathname.startsWith("/explore");
  const isNewsDetail = location.pathname.startsWith("/news/");
  const isSearch = location.pathname === "/search" || location.pathname.startsWith("/search/");

  return (
    <>
  {!(isExplore || isNewsDetail || isSearch) && <Header onSearch={handleSearch} />} 
  {!isExplore && !isNewsDetail && <CategoryNav />}  

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/search" element={<Search />} />
        <Route path="/search/:query" element={<SearchResults />} />
        <Route path="/news/:id" element={<NewsDetail />} />
        <Route path="/explore/*" element={<Explore />} />
      </Routes>
    </>
  );
}

export default App;
