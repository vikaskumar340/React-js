const Header = () => {
  return (
    <div className="header">
      <div className="logo-section">
        <img className="logo" src={new URL('../../assets/imgs/food-logo.jpg', import.meta.url).href} />
      </div>
      <div className="nav-items">
        <ul>
          <li>Home</li>
          <li>About</li>
          <li>Contact Us</li>
          <li>Cart</li>
        </ul>
      </div>
    </div>
  )
}

export default Header;