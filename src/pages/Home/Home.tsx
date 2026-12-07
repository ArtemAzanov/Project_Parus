import { useState } from 'react';
import './Home.scss';
import { authController } from '@/services/api/controllers/auth-controller';
import { useNavigate } from 'react-router-dom';

const Home = () => {
    const navigation = useNavigate();

    const [login, setLogin] = useState('')
    const [inregister, setInregister] = useState(false);
    const [password, setPassword] = useState('')

    const reg = () => {
        if (inregister) {
            const data = {
                username: login,
                password: password
            }

            authController.register(data)
                .then((response) => {
                    console.log(response)
                    localStorage.setItem('token', response.data.token);
                    localStorage.setItem('username', response.data.username);
                    navigation('/');
                })
                .catch((error)=>{
                    console.log(error)
                })
        }else{
            const data = {
                  username: login,
                password: password
            }
            authController.login(data)
                .then((response) => {
                    console.log(response)
                    localStorage.setItem('token', response.data.token);
                    localStorage.setItem('username', response.data.username);
                    navigation('/');
                })
                .catch((error)=>{
                    console.log(error)
                })

        }
    }

    return <div className="home-page">
        <div className="container">
            {inregister ?
                <h1>Регистрация</h1>
                :
                <h1>Вход</h1>
            }
            <input value={login} onChange={(event) => setLogin(event.target.value)}/>
            <input value={password} type='password' onChange={(event) => setPassword(event.target.value)}/>
            <button onClick={() => setInregister(!inregister)}>{inregister ? "Войти" : "Зарегистрироваться"} </button>
            <button onClick={reg}>{inregister ? "Зарегистрироваться" : "Войти"}</button>
        </div>
    </div>
};

export default Home;