import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Navbars from './Components/Navbars';
import Banners from './Components/Banners';
import Intro from './Components/Intro.jsx';
import Services from './Components/Services';
import Skills from './Components/Skills';
import Resume from './Components/Resume';
import Contact from './Components/Contact';
import About from './Components/About';
import Portfolio from './Components/Portfolio';
import Contactus from './Components/Contactus';




// 👇 Home page content as a separate component
const Home = () => {
  return (
    <>
      <Banners />
      <Intro />
      <Services />
      <Skills />
      <Resume />
      <Contact />
    </>
  );
};

function App() {
  return (
    <Router>
      <Navbars />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/portfolio" element={<Portfolio />} />
                <Route path="/contactus" element={<Contactus />} />


      </Routes>
    </Router>
  );
}

export default App;
