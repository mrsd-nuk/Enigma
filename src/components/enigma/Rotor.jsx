const Rotor = ({ pos, manuelnaPromjena }) => {
    const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

    return (
        <div className="rotor">
            <div className="rotor-kontrole">
                <button onClick={() => manuelnaPromjena(1)} className="rotor-btn">▲</button>
                <div className="rotor-box">{alphabet[pos]}</div>
                <button onClick={() => manuelnaPromjena(-1)} className="rotor-btn">▼</button>
            </div>
        </div>
    );
};

export default Rotor;