import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import ServicesPage from './pages/ServicesPage';
import BlogPage from './pages/BlogPage';
import BlogPostPage from './pages/BlogPostPage';
import { NAV_ITEMS, BLOG_POSTS } from './constants';

const App: React.FC = () => {
  return (
    <HashRouter>
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main id="main-content" className="flex-grow">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path={NAV_ITEMS[1].path} element={<AboutPage />} />
            <Route path={NAV_ITEMS[2].path} element={<ContactPage />} />
            <Route path={NAV_ITEMS[3].path} element={<ServicesPage />} />
            <Route path={NAV_ITEMS[4].path} element={<BlogPage />} />
            {BLOG_POSTS.map((post) => (
              <Route
                key={post.id}
                path={`${NAV_ITEMS[4].path}/${post.slug}`}
                element={<BlogPostPage />}
              />
            ))}
          </Routes>
        </main>
        <Footer />
      </div>
    </HashRouter>
  );
};

export default App;