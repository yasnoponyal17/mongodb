const express = require('express');
const mongoose = require('mongoose');

const app = express();
const PORT = process.env.PORT || 3000;


app.use(express.urlencoded({ extended: true }));

app.get('/login/', (req, res) => {
    res.setHeader('Content-Type', 'text/plain');
    res.send('1155290');
});


app.post('/insert/', async (req, res) => {
    const { login, password, URL } = req.body;

    if (!login || !password || !URL) {
        return res.status(400).send('Ошибка: Поля login, password и URL обязательны.');
    }

    let connection;
    try {
        connection = await mongoose.createConnection(URL, {
            useNewUrlParser: true,
            useUnifiedTopology: true
        });

        const UserSchema = new mongoose.Schema({
            login: { type: String, required: true },
            password: { type: String, required: true }
        }, { versionKey: false });

        const User = connection.model('User', UserSchema, 'users');

        const newUser = new User({ login, password });
        await newUser.save();

        res.status(201).send('Документ успешно добавлен в коллекцию users');
    } catch (error) {
        console.error('Ошибка при работе с MongoDB:', error);
        res.status(500).send(`Ошибка сервера: ${error.message}`);
    } finally {
        if (connection) {
            await connection.close();
        }
    }
});

app.listen(PORT, () => {
    console.log(`Сервер запущен на порту ${PORT}`);
});