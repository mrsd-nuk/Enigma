import User from '../models/user.js';
import Sifre from '../models/sifre.js';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';

export const registerUser = async (req, res) => {
    try {
        const { username, password } = req.body;
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);
        const user = new User({ 
            username, 
            password: hashedPassword 
        });
        await user.save();
        res.status(201).json(user);
        const createToken = (_id) => {
        return jwt.sign({ _id }, process.env.JWT_SECRET, { expiresIn: '1h' });
    };
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
}

export const loginUser = async (req, res) => {
    const createToken = (_id) => {
        return jwt.sign({ _id }, process.env.JWT_SECRET, { expiresIn: '1h' });
    };
    try {
        const { username, password } = req.body;
        const user = await User.findOne({ username });
        if (!user) {
            return res.status(404).json({ error: 'Nije pronađen korisnik' });
        }
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(401).json({ error: 'Nevažeći akreditivi' });
        }
        const token = createToken(user._id);
        res.status(200).json({
            message: 'Korisnik uspješno prijavljen',
            token,
            userId: user._id
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

export const deleteuser = async (req, res) => {
    try {
        const userId = req.params.id;
        await Sifre.deleteMany({ userId: userId }); 
        const user = await User.findByIdAndDelete(userId);
        if (!user) {
            return res.status(404).json({ error: 'Korisnik nije pronađen' });
        }
        res.status(200).json({ message: 'Korisnik uspješno obrisan' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};