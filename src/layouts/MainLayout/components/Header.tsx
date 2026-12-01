import { Link, NavLink } from 'react-router-dom';
import './Header.scss';

const Header = () => {
    const navItems = [
        { path: 'auth', label: 'Вход' },
        { path: '/', label: 'Меню' },
         { path: 'create', label: 'Создание продукта' },
        
    ];

    return <header className="header">
        <div className="container">
            <div className="header-content">
                <Link to="/" className="logo">
                    Буфет Парус
                </Link>

                <nav className="nav">
                    {navItems.map((item) => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            className={({ isActive }) =>
                                isActive ? 'nav-link active' : 'nav-link'
                            }
                        >
                            {item.label}
                        </NavLink>
                    ))}
                </nav>
            </div>
        </div>
    </header>
};

export default Header;