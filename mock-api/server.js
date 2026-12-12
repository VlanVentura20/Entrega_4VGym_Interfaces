const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

app.use('/activity-types', require('./routes/activity-types'));
app.use('/monitors', require('./routes/monitors'));
app.use('/activities', require('./routes/activities'));

app.get('/', (req, res) => {
    res.send('API 4V GYM funcionando');
});

app.listen(PORT, () => {
    console.log(`API levantada en http://localhost:${PORT}`);
});