const Tipkovnica = ({ pritisnutoSlovo }) => {
    const redovi = ["QWERTZUIOP","ASDFGHJKL","YXCVBNM"];

    return (
        <div className="tipkovnica">
            {redovi.map((red, i) => (
                <div key={i} className="tipkovnica-red">
                    {red.split("").map(l => (
                        <button key={l} onClick={() => pritisnutoSlovo(l)} className="tipka">
                            {l}
                        </button>
                    ))}
                </div>
            ))}
        </div>
    );
};

export default Tipkovnica;