import { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/Autentifikacija';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const Poruke = () => {
    const [messages, setMessages] = useState([]);
    const [selectedMessage, setSelectedMessage] = useState(null);
    const [loading, setLoading] = useState(true);
    const { user, setUser } = useContext(AuthContext);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchMessages = async () => {
            try {
                const storedUser = JSON.parse(localStorage.getItem('user'));
                const token = user?.token || storedUser?.token;

                if (!token) {
                    navigate('/login');
                    return;
                }

                const res = await axios.get('http://localhost:5000/api/sifre', {
                    headers: { Authorization: `Bearer ${token}` }
                });
                setMessages(res.data);
            } catch (err) {
                console.error("Greška pri preuzimanju poruka", err);
            } finally {
                setLoading(false);
            }
        };

        fetchMessages();
    }, [user, navigate]);
    const handleDelete = async (id) => {
        if (!window.confirm("Obrisati ovu poruku iz trezora?")) return;
        try {
            const token = user?.token || JSON.parse(localStorage.getItem('user'))?.token;
            await axios.delete(`http://localhost:5000/api/sifre/${id}`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setMessages(messages.filter(msg => msg._id !== id));
            setSelectedMessage(null);
        } catch (err) {
            alert("Greška: " + (err.response?.data?.error || "Server error"));
        }
    };
    const handleDeleteAccount = async () => {
        const storedUser = JSON.parse(localStorage.getItem('user'));
        const userId = JSON.parse(localStorage.getItem('user'))?.userId;
        const token = user?.token || storedUser?.token;
        if (!userId) {
            alert("Greška: ID korisnika nije pronađen.");
            return;
        }
        if (!window.confirm("KONAČNO UPOZORENJE: Trajno brišete nalog i sve poruke! Nastaviti?")) {
            return;
        }
        try {
            await axios.delete(`http://localhost:5000/api/users/${userId}`, {
                headers: { Authorization: `Bearer ${token}` }
            });

            localStorage.removeItem('user');
            setUser(null);
            navigate('/register');
        } catch (err) {
            console.error(err);
            alert("Greška: " + (err.response?.data?.error || "Neuspešno brisanje naloga"));
        }
    };

    const formatText = (text) => text.replace(/(.{4})/g, '$1 ').trim();

    if (loading) return <div className="loader">Učitavanje...</div>;

    return (
        <div className="poruke-prozor">
            <h2 className="stranica-title">Trezor Poruka</h2>
            
            <div className="poruke-grid">
                <div className="poruke-list">
                    {messages.length === 0 ? (
                        <p className="no-data">Nema sačuvanih poruka.</p>
                    ) : (
                        messages.map((msg) => (
                            <div 
                                key={msg._id} 
                                className={`poruke-item ${selectedMessage?._id === msg._id ? 'active' : ''}`}
                                onClick={() => setSelectedMessage(msg)}
                            >
                                <span className="msg-date">
                                    {msg.createdAt ? new Date(msg.createdAt).toLocaleDateString('sr-RS') : "Datum nepoznat"}
                                </span>
                                <p className="msg-preview">{formatText(msg.sifra.substring(0, 20))}...</p>
                            </div>
                        ))
                    )}
                </div>

                <div className="poruke-detalji">
                {selectedMessage ? (
                    <div className="detalji-card">
                        <h3>Detalji Poruke</h3>
                        
                        <div className="detalji-box">
                            <label>ORIGINALNI TEKST</label>
                            <textarea 
                                className="detalji-textarea"
                                value={formatText(selectedMessage.sifra)} 
                                readOnly 
                            />
                        </div>

                        <div className="detalji-box highlight">
                            <label>ŠIFROVANI TEKST (ENIGMA)</label>
                            <textarea 
                                className="detalji-textarea"
                                value={formatText(selectedMessage.poruka)} 
                                readOnly 
                            />
                        </div>

                        <button className="btn-delete" onClick={() => handleDelete(selectedMessage._id)}>
                            OBRIŠI IZ TREZORA
                        </button>
                    </div>
                ) : (
                    <div className="prazni-detalji">
                        <p>Izaberite poruku iz liste da biste videli detalje.</p>
                    </div>
                )}
                </div>
            </div>

            <div className="opasna-zona">
                <h3>Opasna Zona</h3>
                <p>Brisanjem profila trajno gubite pristup svim svojim šifrovanim porukama.</p>
                <button className="btn-danger" onClick={handleDeleteAccount}>
                    OBRIŠI MOJ NALOG I SVE PORUKE
                </button>
            </div>
        </div>
    );
};

export default Poruke;