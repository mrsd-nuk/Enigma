import { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/Autentifikacija';

const Navbar = () => {
    const { user, setUser } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem('user');
        setUser(null);
        navigate('/login');
    };

    return (
        <nav className="navbar">
            <div className="nav-logo">
                <Link to="/">ENIGMA</Link>
            </div>
            
            <div className="nav-links">
                {user ? (
                    <>
                        <Link to="/">Simulator</Link>
                        <Link to="/poruke">Moje Poruke</Link>
                        <button onClick={handleLogout} className="logout-btn">Odjavi se</button>
                    </>
                ) : (
                    <>
                        <Link to="/login">Prijava</Link>
                        <Link to="/register">Registracija</Link>
                    </>
                )}
            </div>
        </nav>
    );
};

export default Navbar;