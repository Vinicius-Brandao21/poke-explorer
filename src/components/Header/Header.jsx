import logo from '../../assets/static/img/pokeball_64.png'

const Header = () => {
  return (
    <div>
      <header>
        <a href="#"> <img src={logo} alt="" /></a>
        <nav>
            <ul>
                <li>Home</li>
            </ul>
        </nav>
      </header>
    </div>
  )
}

export default Header
