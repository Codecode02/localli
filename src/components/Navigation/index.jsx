import "./style.scss";

function Navigation({ devicetypeNav }) {
    return (
        <nav className={`header-navigation ${devicetypeNav === "mobile" ? "mobile" : ""}`}>
            <ul className='header-nav-list'>
                <li className='header-nav-item'>
                    <a href="#" className='header-nav-link'>How it works</a>
                </li>
                <li className='header-nav-item'>
                    <a href="#" className='header-nav-link'>Pricing</a>
                </li>
            </ul>
        </nav>
    );
}

export default Navigation;