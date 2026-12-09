import { Link, NavLink, useNavigate } from 'react-router-dom';
import './Header.scss';
import { useState } from 'react';
import { authController } from '@/services/api/controllers/auth-controller';

const Header = () => {
    const navigation = useNavigate();
    const [login, setLogin] = useState<boolean>(localStorage.getItem('token') ? true : false);


    const navItems = [
        { path: '/', label: 'Меню' },
        { path: 'create', label: 'Создание продукта' },
         { path: 'create-category', label: 'Создание категории' },

    ];

    const changeLogin = () => {
        if(login) {
            authController.logout();
            localStorage.removeItem('token');
            localStorage.removeItem('username');

            setLogin(false);
        } else {
            navigation('/auth');
        }
    }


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

                    {login ?
                        <button
                            onClick={changeLogin}
                        >Выход</button>
                        :
                        <button
                            onClick={changeLogin}
                        >Вход</button>
                    }
                </nav>


            </div>
        </div>
    </header>
};

export default Header;