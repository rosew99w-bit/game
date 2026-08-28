const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

// সাময়িকভাবে মেমরিতে ডাটা রাখার জন্য (প্রোডাকশনে ডাটাবেস ব্যবহার করবেন)
let taskSubmissions = [];

// মেইল সাবমিট করার API Endpoint
app.post('/api/submit-task', (req, res) => {
    const { userId, emailSubmitted, taskId } = req.body;

    if (!emailSubmitted || !userId) {
        return res.status(400).json({ success: false, message: 'প্রয়োজনীয় তথ্য দেওয়া হয়নি!' });
    }

    // নতুন সাবমিশন যুক্ত করা
    const newSubmission = {
        id: taskSubmissions.length + 1,
        userId,
        emailSubmitted,
        taskId: taskId || 1,
        status: 'Pending',
        submittedAt: new Date()
    };

    taskSubmissions.push(newSubmission);
    console.log("New Submission Received:", newSubmission);

    res.json({ success: true, message: 'আপনার মেইল সফলভাবে সাবমিট হয়েছে! যাচাই করে ব্যালেন্স যোগ করা হবে।' });
});

// এডমিনের জন্য সাবমিশন দেখার API
app.get('/api/admin/submissions', (req, res) => {
    res.json({ success: true, submissions: taskSubmissions });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));