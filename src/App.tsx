import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { FestivalProvider, useFestival } from './context/FestivalContext';
import { AboutPage } from './pages/AboutPage';
import { ActivitiesPage } from './pages/ActivitiesPage';
import { AdminDashboardPage } from './pages/AdminDashboardPage';
import { FoodBeveragePage } from './pages/FoodBeveragePage';
import { FoodPassportPage } from './pages/FoodPassportPage';
import { GalleryNewsPage } from './pages/GalleryNewsPage';
import { HomePage } from './pages/HomePage';
import { RegistrationPage } from './pages/RegistrationPage';
import { SchedulePage } from './pages/SchedulePage';

function FestivalRouter() {
  const { route } = useFestival();

  switch (route) {
    case '/':
      return <HomePage />;
    case '/about':
      return <AboutPage />;
    case '/food-beverage':
      return <FoodBeveragePage />;
    case '/activities':
      return <ActivitiesPage />;
    case '/schedule':
      return <SchedulePage />;
    case '/registration':
      return <RegistrationPage />;
    case '/gallery-news':
      return <GalleryNewsPage />;
    case '/passport':
      return <FoodPassportPage />;
    case '/admin':
      return <AdminDashboardPage />;
    default:
      return <HomePage />;
  }
}

export default function App() {
  return (
    <FestivalProvider>
      <div className="min-h-screen flex flex-col bg-white text-[#111111]">
        <Navbar />
        <div className="flex-1">
          <FestivalRouter />
        </div>
        <Footer />
      </div>
    </FestivalProvider>
  );
}
