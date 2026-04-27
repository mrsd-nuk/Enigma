const ABECEDA = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

const ROTORS = {
    I:   { wiring: "EKMFLGDQVZNTOWYHXUSPAIBRCJ", notch: 16 },
    II:  { wiring: "AJDKSIRUXBLHWTMCQGZNPYFVOE", notch: 4  },
    III: { wiring: "BDFHJLCPRTXVZNYEIWGAKMUSQO", notch: 21 }
};

const REFLECTOR = "YRUHQSLDPXNGOKMIEBFZCWVJAT";

const wrapIndex = (n) => ((n % 26) + 26) % 26;

const prolazKrozRotor = (char, wiring, offset, reverse = false) => {
    const inputIdx = ABECEDA.indexOf(char);
    const contactIdx = wrapIndex(inputIdx + offset);

    if (!reverse) {
        const resChar = wiring[contactIdx];
        return ABECEDA[wrapIndex(ABECEDA.indexOf(resChar) - offset)];
    } else {
        const contactChar = ABECEDA[contactIdx];
        const resIdx = wiring.indexOf(contactChar);
        return ABECEDA[wrapIndex(resIdx - offset)];
    }
};

export const stepRotors = (pos) => {
    let [r1, r2, r3] = pos;

    const r3AtNotch = r3 === ROTORS.III.notch;
    const r2AtNotch = r2 === ROTORS.II.notch;

    if (r2AtNotch) {
        r1 = (r1 + 1) % 26;
        r2 = (r2 + 1) % 26;
    } else if (r3AtNotch) {
        r2 = (r2 + 1) % 26;
    }

    r3 = (r3 + 1) % 26;

    return [r1, r2, r3];
};

export const stepBack = (pos) => {
    let [r1, r2, r3] = pos;
    
    r3 = wrapIndex(r3 - 1);
    if (r3 === ROTORS.III.notch) {
        r2 = wrapIndex(r2 - 1);
        if (r2 === ROTORS.II.notch) {
            r1 = wrapIndex(r1 - 1);
        }
    }
    return [r1, r2, r3];
};

export const encryptChar = (char, pos) => {
    const upperChar = char.toUpperCase();
    pos = stepRotors(pos);
    if (!ABECEDA.includes(upperChar)) return null;

    let current = upperChar;

    current = prolazKrozRotor(current, ROTORS.III.wiring, pos[2]);
    current = prolazKrozRotor(current, ROTORS.II.wiring, pos[1]);
    current = prolazKrozRotor(current, ROTORS.I.wiring, pos[0]);

    current = REFLECTOR[ABECEDA.indexOf(current)];

    current = prolazKrozRotor(current, ROTORS.I.wiring, pos[0], true);
    current = prolazKrozRotor(current, ROTORS.II.wiring, pos[1], true);
    current = prolazKrozRotor(current, ROTORS.III.wiring, pos[2], true);

    return current;
};