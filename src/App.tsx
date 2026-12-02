import Navbar from './components/Navbar';
import Hero from './components/Hero/Hero';
import DemoFab from './components/DemoFab';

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
      <main>
        <Hero onBookDemo={handleBookDemo} />
      </main>
    </div>
  );
}