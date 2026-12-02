import Navbar from './components/Navbar';
import Hero from './components/Hero/Hero';
import About from './components/About';
import YouTubeSection from './components/YouTube';

export default function App() {
  const handleBookDemo = () => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="relative min-h-screen w-full">
      <Navbar />
      <main id="index">
        <Hero onBookDemo={handleBookDemo} />
        <About />
        <YouTubeSection />
      </main>
    </div>
  );
}