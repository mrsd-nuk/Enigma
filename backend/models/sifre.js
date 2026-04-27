import mongoose from 'mongoose';

const sifreSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    poruka: {
        type: String,
        required: true,
    },
    sifra: {
        type: String,
        required: true,
    }
}, { timestamps: true });

export default mongoose.model('Sifre', sifreSchema);