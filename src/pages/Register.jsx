import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';

const Register = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState(null);
    const navigate = useNavigate();

    const Submit = async (e) => {
        e.preventDefault();
        setError(null);
        if (username.length < 4 || password.length < 4) {
            setError("Korisničko ime i lozinka moraju imati barem 4 karaktera.");
            return;
        }
        try {
            await axios.post('/api/users/register', { username, password });
            navigate('/login');
        } catch (err) {
            setError(err.response?.data?.error || "Registracija nije uspela.");
        }
    };

    return (
        <div className="autentifikacija-page-wrapper">
            <div className="autentifikacija-card">
                <h2>Registracija</h2>
                
                {error && <div className="error-msg">{error}</div>}

                <form className="autentifikacija-form" onSubmit={Submit}>
                    <div className="form-group">
                        <label>Korisničko ime</label>
                        <input 
                            type="text" 
                            placeholder="Izaberite username" 
                            value={username} 
                            onChange={(e) => setUsername(e.target.value)} 
                            required 
                        />
                    </div>
                    
                    <div className="form-group">
                        <label>Lozinka</label>
                        <input 
                            type="password" 
                            placeholder="Izaberite lozinku" 
                            value={password} 
                            onChange={(e) => setPassword(e.target.value)} 
                            required 
                        />
                    </div>

                    <button type="submit" className="btn-auth">Registruj se</button>
                </form>

                <div className="autentifikacija-footer">
                    Već imate nalog? <Link to="/login">Prijavite se ovde</Link>
                </div>
            </div>
        </div>
    );
};

export default Register;