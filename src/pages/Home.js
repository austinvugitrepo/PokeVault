
import { Link } from 'react-router-dom';
import './Home.css';

const features = [
  {
    number: '01',
    label: 'EXPLORE',
    title: 'Pokedex',
    text: 'Discover Pokémon and explore their stats and information.',
    to: '/pokedex'
  },
  {
    number: '02',
    label: 'CREATE',
    title: 'Team Builder',
    text: 'Choose up to six Pokémon and put together your battle team.',
    to: '/team-builder'
  },
  {
    number: '03',
    label: 'YOUR ACCOUNT',
    title: 'Dashboard',
    text: 'View your saved information and manage your teams.',
    to: '/dashboard'
  },
  {
    number: '04',
    label: 'LEARN MORE',
    title: 'About',
    text: 'Learn more about PokeVault and the team behind the project.',
    to: '/about'
  }
];

function Home() {
  return (
    <section className="home">

      <header className="home-hero">
        <div className="home-hero-content">
          <p className="home-eyebrow">YOUR POKÉMON JOURNEY STARTS HERE!</p>

          <h1>Build Your Team.<br />Plan Your Battle.</h1>

          <p className="home-description">
            Browse Pokémon, create your own teams, and keep everything
            organized in one place with PokeVault.
          </p>

          <Link to="/team-builder" className="home-button">
            Start Building <span aria-hidden="true">→</span>
          </Link>
        </div>
      </header>

      <div className="home-section-heading">
        <div>
          <p className="home-eyebrow">EXPLORE</p>
          <h2>What would you like to do?</h2>
        </div>
        <p>Choose a section to get started.</p>
      </div>

      <div className="home-grid">
        {features.map(({ number, label, title, text, to }) => (
          <Link key={title} to={to} className="home-card">
            <div className="home-card-top">
              <span className="home-card-number">{number}</span>
              <span className="home-card-label">{label}</span>
            </div>

            <h3>{title}</h3>
            <p>{text}</p>

            <span className="home-card-link" aria-hidden="true">
              Explore <span>→</span>
            </span>
          </Link>
        ))}
      </div>

    </section>
  );
}

export default Home;
