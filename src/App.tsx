import './App.css';

type Category = {
  name: string;
  description: string;
  image: string;
};

type Product = {
  name: string;
  category: string;
  price: string;
  image: string;
  label?: string;
};

type Testimonial = {
  quote: string;
  name: string;
  role: string;
};

const filterOptions = ['All', 'Hair Accessories', 'Jewelry', 'Socks'];

const categories: Category[] = [
  {
    name: 'Hair Accessories',
    description: 'Curated headbands, pins, and scrunchies for boutique retailers.',
    image:
      'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=700&q=80',
  },
  {
    name: 'Jewelry',
    description: 'Statement earrings, necklaces, and rings crafted by artisans.',
    image:
      'https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?auto=format&fit=crop&w=700&q=80',
  },
  {
    name: 'Designer Socks',
    description: 'Seasonal sock collections with premium yarns and packaging.',
    image:
      'https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?auto=format&fit=crop&w=700&q=80',
  },
];

const spotlightProducts: Product[] = [
  {
    name: 'Satin Knot Headband Set',
    category: 'Hair Accessories',
    price: '$24.00',
    image:
      'https://images.unsplash.com/photo-1587300003388-59208cc962cb?auto=format&fit=crop&w=700&q=80',
    label: 'Top Pick',
  },
  {
    name: 'Layered Pendant Necklace',
    category: 'Jewelry',
    price: '$58.00',
    image:
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=700&q=80',
  },
  {
    name: 'Hand-Dyed Bamboo Socks',
    category: 'Designer Socks',
    price: '$32.00',
    image:
      'https://images.unsplash.com/photo-1581349480377-6c76d5fd7f53?auto=format&fit=crop&w=700&q=80',
    label: 'Limited',
  },
  {
    name: 'Crystal Hairpin Trio',
    category: 'Hair Accessories',
    price: '$36.00',
    image:
      'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=700&q=80',
  },
];

const testimonials: Testimonial[] = [
  {
    quote:
      'Zeenkaar helped us source boutique-quality products with transparent shipping and reliable support.',
    name: 'Alisha Verma',
    role: 'Founder, Glow Lab',
  },
  {
    quote:
      'Their curated marketplace made it simple for us to expand our product line without the sourcing headaches.',
    name: 'Daniel Kim',
    role: 'Head of Retail, Aura Living',
  },
];

const App = () => {
  return (
    <div className="app-shell">
      <header className="hero">
        <div className="hero__brand">
          <span className="logo">Zeenkaar</span>
          <nav className="nav-links">
            <a href="#categories">Categories</a>
            <a href="#spotlight">Trending</a>
            <a href="#services">Services</a>
            <a href="#stories">Stories</a>
          </nav>
        </div>
        <div className="hero__search">
          <div className="search-bar">
            <label htmlFor="search-input" className="sr-only">
              Search products
            </label>
            <input
              id="search-input"
              type="search"
              placeholder="Search Zeenkaar for suppliers, products, inspirations..."
            />
            <button type="button">Explore</button>
          </div>
          <div className="hero__stats">
            <div>
              <span className="hero__stat-number">10k+</span>
              <span className="hero__stat-label">Boutique sellers</span>
            </div>
            <div>
              <span className="hero__stat-number">62</span>
              <span className="hero__stat-label">Global regions</span>
            </div>
            <div>
              <span className="hero__stat-number">48h</span>
              <span className="hero__stat-label">Avg. shipping</span>
            </div>
          </div>
        </div>
        <div className="hero__filters" role="group" aria-label="Quick category filters">
          <div className="hero__filters-chips">
            {filterOptions.map((option, index) => (
              <button
                key={option}
                type="button"
                className={`filter-chip${index === 0 ? ' filter-chip--active' : ''}`}
                aria-pressed={index === 0}
              >
                {option}
              </button>
            ))}
          </div>
          <div className="hero__filters-actions">
            <button type="button" className="filter-dropdown">
              Newest arrivals
              <span aria-hidden="true">▾</span>
            </button>
            <button type="button" className="filter-reset">Reset</button>
          </div>
        </div>
        <section className="hero__content">
          <div className="hero__text">
            <h1>Connect with bespoke suppliers tailored for your brand.</h1>
            <p>
              Zeenkaar brings premium sourcing, curated collections, and lightning-fast fulfillment into one elevated marketplace designed for modern labels.
            </p>
            <div className="hero__actions">
              <button className="btn btn--primary">Start Sourcing</button>
              <button className="btn btn--ghost">Book a Discovery Call</button>
            </div>
            <div className="hero__badges">
              <span>Verified partners</span>
              <span>Wholesale pricing</span>
              <span>Personalized catalog</span>
            </div>
          </div>
          <div className="hero__visual">
            <div className="hero__card">
              <p className="hero__card-title">Weekly Highlights</p>
              <ul>
                <li>
                  <span className="dot dot--pink" />
                  Lip &amp; Cheek Tints dropship ready
                </li>
                <li>
                  <span className="dot dot--white" />
                  Smart wellness devices bundle
                </li>
                <li>
                  <span className="dot dot--pink" />
                  Artisan gift boxes shipping worldwide
                </li>
              </ul>
            </div>
            <div className="hero__card hero__card--secondary">
              <p className="hero__card-title">Supplier response time</p>
              <div className="hero__card-metric">
                <span>23 mins</span>
                <small>Median, last 7 days</small>
              </div>
              <div className="hero__progress">
                <div className="hero__progress-fill" />
              </div>
            </div>
          </div>
        </section>
      </header>

      <main>
        <section id="categories" className="section">
          <div className="section__header">
            <h2>Curated Categories</h2>
            <p>Every collection comes pre-styled with samples, packaging, and marketing collateral.</p>
          </div>
          <div className="card-grid">
            {categories.map((category) => (
              <article className="category-card" key={category.name}>
                <img src={category.image} alt={category.name} loading="lazy" />
                <div className="category-card__content">
                  <h3>{category.name}</h3>
                  <p>{category.description}</p>
                  <button type="button" className="link-button">
                    View catalog
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="spotlight" className="section section--highlight">
          <div className="section__header">
            <h2>Spotlight Drops</h2>
            <p>High-converting picks refreshed daily. Request private labeling with one click.</p>
          </div>
          <div className="product-grid">
            {spotlightProducts.map((product) => (
              <article className="product-card" key={product.name}>
                {product.label && <span className="product-card__label">{product.label}</span>}
                <img src={product.image} alt={product.name} loading="lazy" />
                <div className="product-card__content">
                  <span className="product-card__category">{product.category}</span>
                  <h3>{product.name}</h3>
                  <p className="product-card__price">{product.price}</p>
                  <div className="product-card__actions">
                    <button type="button" className="btn btn--sm btn--primary">
                      Request sample
                    </button>
                    <button type="button" className="btn btn--sm btn--ghost">
                      Add to pipeline
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="services" className="section services">
          <div className="section__header">
            <h2>Services That Scale With You</h2>
            <p>From sourcing to storefront, Zeenkaar is built for brand builders.</p>
          </div>
          <div className="services__grid">
            <div>
              <h3>Visual Merchandising Studio</h3>
              <p>
                Product photography, video reels, and lookbooks aligned to your brand palette in under 72 hours.
              </p>
            </div>
            <div>
              <h3>Logistics &amp; Quality Control</h3>
              <p>
                Fulfillment partners in 15 countries with milestone inspections and automated tracking updates.
              </p>
            </div>
            <div>
              <h3>Wholesale Marketplace</h3>
              <p>
                Offer curated packs, limited batches, and recurring subscription boxes to your retail partners.
              </p>
            </div>
            <div>
              <h3>Brand Strategy Lab</h3>
              <p>
                Collaborate with sourcing specialists to create seasonal lines, pop-up experiences, and drop strategies.
              </p>
            </div>
          </div>
        </section>

        <section id="stories" className="section testimonials">
          <div className="section__header">
            <h2>Partner Stories</h2>
            <p>Brands around the globe scale faster with Zeenkaar.</p>
          </div>
          <div className="testimonial-grid">
            {testimonials.map((testimonial) => (
              <blockquote key={testimonial.name}>
                <p>&ldquo;{testimonial.quote}&rdquo;</p>
                <footer>
                  <span>{testimonial.name}</span>
                  <span>{testimonial.role}</span>
                </footer>
              </blockquote>
            ))}
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="footer__brand">
          <span className="logo">Zeenkaar</span>
          <p>Premium sourcing marketplace for modern, experience-led brands.</p>
        </div>
        <div className="footer__links">
          <div>
            <h4>Discover</h4>
            <a href="#categories">Categories</a>
            <a href="#spotlight">Spotlight</a>
            <a href="#services">Services</a>
          </div>
          <div>
            <h4>Support</h4>
            <a href="#!">Knowledge base</a>
            <a href="#!">Live concierge</a>
            <a href="#!">Partner onboarding</a>
          </div>
          <div>
            <h4>Contact</h4>
            <a href="mailto:hello@zeenkaar.com">hello@zeenkaar.com</a>
            <a href="tel:+1234567890">+1 (234) 567-890</a>
            <a href="#!">Book demo</a>
          </div>
        </div>
        <div className="footer__meta">
          <span>© {new Date().getFullYear()} Zeenkaar. All rights reserved.</span>
          <div className="footer__meta-links">
            <a href="#!">Privacy</a>
            <a href="#!">Terms</a>
            <a href="#!">Cookies</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
