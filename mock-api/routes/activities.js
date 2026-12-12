const express = require('express');
const router = express.Router();

const activities = require('../mock-data/activities.json');
const activityTypes = require('../mock-data/activity-types.json');
const monitors = require('../mock-data/monitors.json');

router.get('/', (req, res) => {
    let result = activities;

    if (req.query.date) {
        const [day, month, year] = req.query.date.split('-');

        result = activities.filter(a => {
            const date = new Date(a.date_start);

            return date.getDate() == day &&
                date.getMonth() + 1 == month &&
                date.getFullYear() == year;
        });
    }

    res.json(result);
});

router.post('/', (req, res) => {
    const activityType = activityTypes.find(t => t.id == req.body.activity_type_id);

    const selectedMonitors = req.body.monitors_id.map(id =>
        monitors.find(m => m.id == id)
    );

    const newActivity = {
        id: Math.max(0, ...activities.map(a => a.id)) + 1,
        activity_type: activityType,
        monitors: selectedMonitors,
        date_start: req.body.date_start,
        date_end: req.body.date_end
    };

    activities.push(newActivity);

    res.status(200).json(newActivity);
});

router.put('/:activityId', (req, res) => {
    const activity = activities.find(a => a.id == req.params.activityId);

    if (!activity) {
        return res.status(404).json({ error: 'Actividad no encontrada' });
    }

    const activityType = activityTypes.find(t => t.id == req.body.activity_type_id);

    const selectedMonitors = req.body.monitors_id.map(id =>
        monitors.find(m => m.id == id)
    );

    activity.activity_type = activityType;
    activity.monitors = selectedMonitors;
    activity.date_start = req.body.date_start;
    activity.date_end = req.body.date_end;

    res.json(activity);
});

router.delete('/:activityId', (req, res) => {
    const index = activities.findIndex(a => a.id == req.params.activityId);

    if (index !== -1) {
        activities.splice(index, 1);
        res.json({ message: 'Actividad eliminada' });
    } else {
        res.status(404).json({ error: 'Actividad no encontrada' });
    }
});

module.exports = router;
