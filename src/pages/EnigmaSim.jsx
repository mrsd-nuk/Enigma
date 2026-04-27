import { useState, useEffect, useContext, useCallback } from 'react';
import { AuthContext } from '../context/Autentifikacija';
import { encryptChar, stepRotors, stepBack } from '../logika/enigmaLogika';
import Lampboard from '../components/enigma/Lampboard';
import Rotor from '../components/enigma/Rotor';
import Tipkovnica from '../components/enigma/Tipkovnica';
import axios from 'axios';

const EnigmaSim = () => {
    const { user } = useContext(AuthContext);
    
    const [positions, setPositions] = useState([0, 0, 0]);
    const [litLetter, setLitLetter] = useState(null);
    
    const [input, setInput] = useState('');
    const [output, setOutput] = useState('');

    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    const handleRotorPromjena = (index, smijer) => {
        setPositions(prev => {
            const newPos = [...prev];
            newPos[index] = (newPos[index] + smijer + 26) % 26;
            return newPos;
        });
    };

    const procesovanjeTipke = useCallback((char) => {
        const upperChar = char.toUpperCase();
        if (char.length !== 1 || !/[A-Z]/.test(upperChar)) {
            return;
        }

        const encrypted = encryptChar(upperChar, positions);
        if (!encrypted) return;

        const nextPos = stepRotors(positions);

        setPositions(nextPos);
        setLitLetter(encrypted);
        setInput(prev => prev + upperChar);
        setOutput(prev => prev + encrypted);

        setTimeout(() => setLitLetter(null), 300);
    }, [positions]);

    useEffect(() => {
        const handlePritisakTipke = (e) => {
            if (e.ctrlKey || e.altKey || e.metaKey) return;
            if (e.key === 'Backspace') {
                handleBackspace();
            } else {
                procesovanjeTipke(e.key);
            }
        };

        window.addEventListener('keydown', handlePritisakTipke);
        return () => window.removeEventListener('keydown', handlePritisakTipke);
    }, [procesovanjeTipke, input]);

    const handleSave = async () => {
        setError('');
        setSuccess('');

        if (!output) {
            setError("Prvo ukucajte poruku!");
            return;
        }
        
        try {
            const token = user?.token || JSON.parse(localStorage.getItem('user'))?.token;
            
            await axios.post('http://localhost:5000/api/sifre', 
                { poruka: input, sifra: output }, 
                { headers: { Authorization: `Bearer ${token}` } }
            );
            handleClear();
            setSuccess("Šifra uspešno sačuvana u bazi!");
            setTimeout(() => setSuccess(''), 3000);
        } catch (err) {
            console.error(err);
            setError(err.response?.data?.error || "Greška pri čuvanju na serveru.");
        }
    };

    const handleBackspace = () => {
        if (input.length === 0) return;
        setInput(prev => prev.slice(0, -1));
        setOutput(prev => prev.slice(0, -1));
        setPositions(prev => stepBack(prev));
    };

    const handleClear = () => {
        setInput('');
        setOutput('');
        setPositions([0, 0, 0]);
        setError('');
        setSuccess('');
    };

    const formatText = (text) => text.replace(/(.{4})/g, '$1 ').trim();

    return (
        <div className="enigma-page-wrapper">
            <div className="enigma-box">
                {error && <div className="error-message">{error}</div>}
                {success && <div className="success-message">{success}</div>}
                <div className="text-display-container">
                    <div className="text-field">
                        <label>ULAZ (Plaintext)</label>
                        <textarea value={formatText(input)} readOnly placeholder="Kucajte na tastaturi..." />
                    </div>
                    <div className="text-field">
                        <label>IZLAZ (Ciphertext)</label>
                        <textarea value={formatText(output)} readOnly placeholder="Šifrovani tekst..." />
                    </div>
                </div>
                
                <div className="rotorski-prozor">
                    <Rotor 
                        pos={positions[0]} 
                        manuelnaPromjena={(smijer) => handleRotorPromjena(0, smijer)} 
                    />
                    <Rotor 
                        pos={positions[1]} 
                        manuelnaPromjena={(smijer) => handleRotorPromjena(1, smijer)} 
                    />
                    <Rotor 
                        pos={positions[2]} 
                        manuelnaPromjena={(smijer) => handleRotorPromjena(2, smijer)} 
                    />
                </div>

                <Lampboard upaljenoSlovo={litLetter} />

                <Tipkovnica pritisnutoSlovo={procesovanjeTipke} />

                <div className="masina-controle">
                    <button onClick={handleBackspace} className="btn-back">
                        OBRIŠI SLOVO (⌫)
                    </button>
                    <button onClick={handleClear} className="btn-reset">
                        OČISTI SVE
                    </button>
                    <button onClick={handleSave} className="btn-save">
                        SAČUVAJ U BAZU
                    </button>
                </div>
            </div>
        </div>
    );
};

export default EnigmaSim;