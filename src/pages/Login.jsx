import { useState, useContext } from 'react';
import { AuthContext } from '../context/Autentifikacija';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';

const Login = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState(null);
    const { setUser } = useContext(AuthContext);
    const navigate = useNavigate();

    const Submit = async (e) => {
        e.preventDefault();
        setError(null);
        if (username.length < 4 || password.length < 4) {
            setError("Korisničko ime i lozinka moraju imati barem 4 karaktera.");
            return;
        }
        try {
            const res = await axios.post('/api/users/login', { username, password });
            localStorage.setItem('user', JSON.stringify(res.data));
            setUser(res.data);
            navigate('/');
        } catch (err) {
            setError(err.response?.data?.error || "Prijava nije uspela. Proverite kredencijale.");
        }
    };

    return (
        <div className="autentifikacija-page-wrapper">
            <div className="autentifikacija-card">
                <h2>Prijavljivanje</h2>
                
                {error && <div className="error-msg">{error}</div>}

                <form className="autentifikacija-form" onSubmit={Submit}>
                    <div className="form-group">
                        <label>Korisničko ime</label>
                        <input 
                            type="text" 
                            placeholder="Unesite username" 
                            value={username} 
                            onChange={(e) => setUsername(e.target.value)} 
                            required 
                        />
                    </div>
                    
                    <div className="form-group">
                        <label>Lozinka</label>
                        <input 
                            type="password" 
                            placeholder="Unesite lozinku" 
                            value={password} 
                            onChange={(e) => setPassword(e.target.value)} 
                            required 
                        />
                    </div>

                    <button type="submit" className="btn-auth">Log In</button>
                </form>

                <div className="autentifikacija-footer">
                    Nemate nalog? <Link to="/register">Registrujte se ovde</Link>
                </div>
            </div>
        </div>
    );
};

export default Login;