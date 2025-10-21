const express = require('express');
const { protect, adminOnly } = require('../middlewares/authMiddleware');
const { exportTasksReport, exportUsersReport } = require('../controllers/reportController');

const router = express.Router();

router.get("/export/tasks", protect, adminOnly, exportTasksReport); //export all tasks as Excel/PDF
router.get("/export/users", protect, adminOnly, exportUsersReport); //export all users as Excel/PDF


module.exports = router;