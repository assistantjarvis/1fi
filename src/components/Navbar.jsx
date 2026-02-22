import { Link, NavLink } from 'react-router-dom';

function Navbar() {
  return (
    <nav className="navbar" role="navigation" aria-label="Main navigation">
      <div className="navbar-inner">
        <Link to="/" className="navbar-logo" aria-label="1Fi EMI Store Home">
          <div className="navbar-logo-icon" aria-hidden="true">1F</div>
          <div>
            <span className="navbar-logo-text">
              <span>1</span>Fi
            </span>
            <span className="navbar-tagline">EMI Backed by Mutual Funds</span>
          </div>
        </Link>

        <div className="navbar-nav" role="menubar">
          <NavLink
            to="/"
            className={({ isActive }) =>
              ['navbar-link', isActive ? 'navbar-link-active' : ''].join(' ')
            }
            role="menuitem"
          >
            Products
          </NavLink>
          <a href="#" className="navbar-link" role="menuitem">How It Works</a>
          <a href="#" className="navbar-link" role="menuitem">For Business</a>
          <button className="navbar-cta" id="navbar-signup-btn" type="button">
            Sign Up Free
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
