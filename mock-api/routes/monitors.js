const express = require('express');
const router = express.Router();
const monitors = require('../mock-data/monitors.json');

router.get('/', (req, res) => {
    res.json(monitors);
});

router.post('/', (req, res) => {
    const newMonitor = {
        id: Math.max(0, ...monitors.map(m => m.id)) + 1,
        name: req.body.name,
        email: req.body.email,
        phone: req.body.phone,
        photo: req.body.photo
    };

    monitors.push(newMonitor);

    res.status(200).json(newMonitor);
});

router.put('/:monitorId', (req, res) => {
    const monitor = monitors.find(m => m.id == req.params.monitorId);

    if (monitor) {
        monitor.name = req.body.name;
        monitor.email = req.body.email;
        monitor.phone = req.body.phone;
        monitor.photo = req.body.photo;

        res.json(monitor);
    } else {
        res.status(404).json({ error: 'Monitor no encontrado' });
    }
});

router.delete('/:monitorId', (req, res) => {
    const index = monitors.findIndex(m => m.id == req.params.monitorId);

    if (index !== -1) {
        monitors.splice(index, 1);
        res.json({ message: 'Monitor eliminado' });
    } else {
        res.status(404).json({ error: 'Monitor no encontrado' });
    }
});

module.exports = router;
