export const BASE_URL = "http://localhost:8000";

// utils/apiPaths.js
export const API_PATHS = {
    AUTH: {
        REGISTER: "/api/auth/register",   // Register new user
        LOGIN: "/api/auth/login",  // Login user
        GET_PROFILE: "/api/auth/profile",  // Get user profile
    },

    USERS: {
        GET_ALL_USERS: "/api/users", // Get all users
        GET_USER_BY_ID: (userId) => `/api/users/${userId}`, // Get user by ID
        CREATE_USER: "/api/users",  // Create a new user (Admin only)
        UPDATE_USER: (userId) => `/api/users/${userId}`,  // Update user details by ID
        DELETE_USER: (userId) => `/api/users/${userId}`, // Delete user by ID
    },

    TASKS: {
        GET_DASHBOARD_DATA: "/api/tasks/dashboard-data",  // Get dashboard data for tasks
        GET_USER_DASHBOARD_DATA: "/api/tasks/user-dashboard-data", // Get user-specific dashboard data
        GET_ALL_TASKS: "/api/tasks",  // Get all tasks (Admin only)
        GET_TASK_BY_ID: (taskId) => `/api/tasks/${taskId}`,  // Get task by ID
        CREATE_TASK: "/api/tasks", // Create a new task (Admin only)
        UPDATE_TASK: (taskId) => `/api/tasks/${taskId}`, // Update a task details (Admin only)
        DELETE_TASK: (taskId) => `/api/tasks/${taskId}`, // Delete a task by ID (Admin only)

        UPDATE_TASK_STATUS: (taskId) => `/api/tasks/${taskId}/status`,  // Update task status
        UPDATE_TODO_CHECKLIST: (taskId) => `/api/tasks/${taskId}/todo`,  // Update todo checklist for a task

    },

    REPORTS: {
        EXPORT_TASKS: "/api/reports/export/tasks",  // Export tasks report
        EXPORT_USERS: "/api/reports/export/users",  // Export users report
    },


    IMAGE: {
        UPLOAD_IMAGE: "api/auth/upload-image",   // Upload user profile image
    }
}