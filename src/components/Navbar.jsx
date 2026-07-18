function Navbar() {
  return (
    <nav className="navbar">
      <div className="nav-left">
        <a href="#" className="logo">
          🛒 TechStore
        </a>
      </div>
      <ul className="nav-links">
        <li>
          <a href="#">Products</a>
        </li>
        <li>
          <a href="#">Deals</a>
        </li>
        <li>
          <a href="#">Support</a>
        </li>
        <li>
          <a href="#">About</a>
        </li>
      </ul>
      <div className="nav-right">
        <button className="btn-signin">Sign In</button>
        <button className="btn-signup">Sign Up</button>
      </div>
    </nav>
  );
}

export default Navbar;
