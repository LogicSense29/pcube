import {BrowserRouter, Routes, Route, Navigate, useParams} from 'react-router-dom';
import './App.css';
import DearFounder from './pages/events/DearFounder';
import Layout from './layout/Layout';
import Home from './pages/Home';
import Portfolio from './pages/Portfolio';
import Services from './pages/Services';
import Blog from './pages/Blog';
import Career from './pages/Career';
import Referral from './pages/Referral';
import About from './pages/About';
import Onboarding from './pages/Onboarding';
import Contact from './pages/Contact';

// Old links lived under /studio; keep them working.
function StudioRedirect() {
  const { '*': rest } = useParams();
  return <Navigate to={`/${rest ?? ''}`} replace />;
}

function App() {

  return (
    <BrowserRouter>
      <Routes>
        {/* Events */}
        <Route path='events/dear-founder' element={<DearFounder />} />

        {/* Main site */}
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path='about' element={<About />} />
          <Route path='portfolio' element={<Portfolio />} />
          <Route path='services' element={<Services />} />
          <Route path='blog' element={<Blog />} />
          <Route path='career' element={<Career />} />
          <Route path='referral' element={<Referral />} />
          <Route path='onboarding' element={<Onboarding />} />
          <Route path='contact-us' element={<Contact />} />
        </Route>

        <Route path='studio/*' element={<StudioRedirect />} />
        <Route path='*' element={<Navigate to='/' replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
