import Sifre from '../models/sifre.js';
import mongoose from 'mongoose';

export const kreirajSifru = async (req, res) => {
    const { userId, poruka, sifra } = req.body;
    try {
        const sfr = await Sifre.create({ userId: req.user._id, poruka, sifra });
        res.status(201).json(sfr);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

export const dobijSifre = async (req, res) => {
    try {
        const sifre = await Sifre.find({ userId: req.user._id });
        res.json(sifre);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

export const dobijSifru = async (req, res) => {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(404).json({ error: 'Ne postoji sifra' });
    }
    const sifra = await Sifre.findById({ _id: id, userId: req.user._id });
    if (!sifra) {
        return res.status(404).json({ error: 'Ne postoji sifra' });
    }
    res.status(200).json(sifra);
};

export const obrisiSifru = async (req, res) => {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(404).json({ error: 'Ne postoji sifra' });
    }
    const sifra = await Sifre.findOneAndDelete({ _id: id, userId: req.user._id });
    if (!sifra) {
        return res.status(404).json({ error: 'Ne postoji sifra' });
    }
    res.status(200).json(sifra);
};