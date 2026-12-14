import { useState } from 'react';
import day2Logo from './assets/bonsai-logo-stacked.svg';
import BosaiPlantComponent from './components/BosaiPlantComponent';
import BosaiPlantTreeComponent from './components/BosaiPlantTreeComponent';
import CheckoutPage from './components/CheckoutPage';

const PLANTS = [
  {
    id: 'p1',
    name: 'Juniper Starter Bonsai',
    price: 20,
    image: '/assets/Bonsaiplant1.jpg',
    isPopular: false,
    features: ['Indoor friendly', 'Ceramic pot included', 'Care guide'],
    buttonText: 'Select Starter',
  },
  {
    id: 'p2',
    name: 'Ficus Pro Bonsai',
    price: 30,
    image: '/assets/Bonsaiplant2.jpg',
    isPopular: true,
    features: ['5-year aged trunk', 'Humidity tray', 'Pruning shears'],
    buttonText: 'Buy Most Popular',
  },
  {
    id: 'p3',
    name: 'Japanese Maple Bonsai',
    price: 40,
    image: '/assets/Bonsaiplant3.jpg',
    isPopular: false,
    features: ['Collector edition', 'Glazed artisan pot', '1-year support'],
    buttonText: 'View Collector',
  },
];

function App() {
  const [selectedPlant, setSelectedPlant] = useState(null);

  if (selectedPlant) {
    return (
      <CheckoutPage
        plant={selectedPlant}
        onBack={() => setSelectedPlant(null)}
      />
    );
  }

  return (
    <div className="pageWrapper">
      {/* Top Navigation */}
      <header className="topNavbar">
        <div className="navInner">
          <div className="brandGroup">
            <img src={day2Logo} className="logo" alt="Bonsai Store logo" />
            <span className="brandName">Bonsai Plant Store</span>
          </div>
          <nav className="navLinks">
            <a href="#plans" className="navLink">Featured Plans</a>
            <a href="#gallery" className="navLink">All 5 Plants</a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="heroSection">
        <span className="heroPill">🌿 Handcrafted Indoor Bonsai Collection</span>
        <h1 className="h1">Bring Calm &amp; Nature Into Your Workspace</h1>
        <p className="heroSubtext">
          Choose from our curated Bonsai tiers with pots &amp; care guides included, or browse the complete 5-plant gallery below.
        </p>
        <div className="heroActions">
          <a href="#plans" className="heroPrimaryBtn">Explore Featured Tiers</a>
          <a href="#gallery" className="heroSecondaryBtn">View Full Gallery</a>
        </div>
      </section>

      {/* Day 2 Featured Tier Cards (Props + children + CSS Modules) */}
      <section id="plans" className="storeSection">
        <h2 className="sectionHeading">Featured Bonsai Tiers</h2>
        <p className="sectionSubheading">
          Click any tier to customize quantity, add a care kit, and proceed to checkout.
        </p>
        <div className="plantComponent">
          {PLANTS.map((plant) => (
            <BosaiPlantTreeComponent
              key={plant.id}
              name={plant.name}
              price={plant.price}
              image={plant.image}
              features={plant.features}
              isPopular={plant.isPopular}
            >
              <button
                type="button"
                className="cardBtn"
                onClick={() => setSelectedPlant(plant)}
              >
                {plant.buttonText}
              </button>
            </BosaiPlantTreeComponent>
          ))}
        </div>
      </section>

      {/* Existing 5-Plant Gallery */}
      <section id="gallery" className="storeSection">
        <h2 className="sectionHeading">All Bonsai Plants Gallery</h2>
        <p className="sectionSubheading">
          All 5 editions available for home, studio, and office gifting.
        </p>
        <BosaiPlantComponent />
      </section>

      {/* Store Highlights Footer */}
      <footer className="storeFooter">
        <div className="footerHighlights">
          <span>✓ Safe Express Packaging</span>
          <span>✓ Beginner Care Guide Included</span>
          <span>✓ 7-Day Healthy Plant Guarantee</span>
        </div>
        <p className="footerCopy">Bonsai Plant Store • Built with React 19 &amp; Vite</p>
      </footer>
    </div>
  );
}

export default App;
