import Intro from "./components/intro/intro";
import Navbar from "./components/navbar";
import Skills from "./components/skills/skills";
import Work from "./components/works/work";
import Contact from "./components/contact/contact";
import Footer from "./components/footer/footer";

function App() {
  return (
    <div className="app">
      <Navbar />
      <Intro />
      <Skills />
      <Work />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
