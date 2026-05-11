import { useSearch } from './hooks/useSearch';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { FeaturesSection } from './components/FeaturesSection';
import { DestinationsSection } from './components/DestinationsSection';
import { NewsletterSection } from './components/NewsletterSection';
import { BlogSection } from './components/BlogSection';
import { Footer } from './components/Footer';

function App() {
  const { searchState } = useSearch();

  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <FeaturesSection />
        <DestinationsSection isLoading={searchState.isLoading} />
        <BlogSection />
        <NewsletterSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
