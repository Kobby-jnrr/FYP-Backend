const express = require('express');
const router = express.Router();
const multer = require('multer')();
const User = require('../models/User');
const Report = require('../models/Report');

router.get('/recent', async (req, res) => {
    try {
        const recentReports = await Report.getRecent(10);
        res.json(recentReports);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Server error fetching recent reports" });
    }
});

router.get('/resources', (req, res) => {
    // Static response for Phase 1 as no DB table was specified for resources yet
    const resources = [
        { id: 1, title: "Emergency Contacts", type: "document", link: "/docs/emergency.pdf" },
        { id: 2, title: "Campus Safety Guidelines", type: "link", link: "https://example.com/safety" },
    ];
    res.json(resources);
});

router.post('/', multer.none(), async (req, res) => {
    try {
        const { type, description, anonymous, name, email } = req.body;

        let user = await User.findByEmail(email);
        let userId;

        if (!user) {
            const result = await User.create({
                first_name: name || "Anonymous",
                last_name: "User",
                phone_number: "N/A",
                email: email || `anon_${Date.now()}@reports.com`
            });
            userId = result.insertId;
        } else {
            userId = user.id;
        }

        await Report.create({
            user_id: userId,
            type: type,
            description: description,
            is_anonymous: anonymous === 'true' // FormData sends booleans as strings
        });

        res.status(201).json({ message: "Report submitted successfully!" });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Server error during submission" });
    }
});

module.exports = router;