const Lampboard = ({ upaljenoSlovo }) => {
    const redovi = ["QWERTZUIOP","ASDFGHJKL","YXCVBNM"];
    return (
        <div className="lampboard">
            {redovi.map((red, i) => (
                <div key={i} className="lamp-red">
                    {red.split("").map(l => (
                        <div key={l} className={`lamp ${upaljenoSlovo === l ? 'lit' : ''}`}>{l}</div>
                    ))}
                </div>
            ))}
        </div>
    );
};
export default Lampboard;