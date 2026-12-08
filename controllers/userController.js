const db = require('../models');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const User = db.User;

async function register(req, res) {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ error: 'Email dan password wajib di isi' });
        }

        const existingUser = await User.findOne({ where: { email } });

        if (existingUser) {
            return res.status(400).json({ error: 'Email sudah terdaftar' });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = await User.create({
            email,
            password: hashedPassword
        });

        return res.status(201).json({
            message: 'Registrasi berhasil',
            id: newUser.id,
            email: newUser.email,
            data: {
                id: newUser.id,
                email: newUser.email
            }
        });

    } catch (error) {
        return res.status(500).json({
            message: 'Terjadi kesalahan pada server',
            error: error.message
        });
    }
}

async function login(req, res) {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ error: 'Email dan password wajib di isi' });
        }

        const foundUser = await User.findOne({
            where: { email }
        });

        if (!foundUser) {
            return res.status(401).json({
                message: 'Email atau password salah'
            });
        }

        const isMatch = await bcrypt.compare(password, foundUser.password);

        if (!isMatch) {
            return res.status(401).json({
                message: 'Email atau password salah'
            });
        }

        const token = jwt.sign(
            {
                id: foundUser.id,
                email: foundUser.email
            },
            process.env.JWT_SECRET,
            {
                expiresIn: process.env.JWT_EXPIRES || '1h'
            }
        );

        return res.status(200).json({
            message: 'Login berhasil',
            token
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
}

module.exports = {
    register,
    login
};