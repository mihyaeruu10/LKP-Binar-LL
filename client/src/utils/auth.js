/**
 * Auth Utility for managing localStorage
 */

const USERS_KEY = 'lazy_users';
const CURRENT_USER_KEY = 'lazy_current_user';

// Helper to get users from localStorage
const getUsers = () => {
    const users = localStorage.getItem(USERS_KEY);
    return users ? JSON.parse(users) : [];
};

// Helper to save users
const saveUsers = (users) => {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
};

export const registerUser = (userData) => {
    const users = getUsers();
    // Check if email or username exists
    const exists = users.find(
        (u) => u.email === userData.email || u.username === userData.username
    );

    if (exists) {
        return { success: false, message: 'Username atau Email sudah terdaftar.' };
    }

    const newUser = {
        id: Date.now().toString(),
        role: 'student', // Default role
        ...userData,
    };

    users.push(newUser);
    saveUsers(users);
    return { success: true, message: 'Registrasi berhasil! Silakan masuk.' };
};

export const loginUser = (identifier, password) => {
    const users = getUsers();
    const user = users.find(
        (u) =>
            (u.email === identifier || u.username === identifier) &&
            u.password === password
    );

    if (!user) {
        return { success: false, message: 'Username/Email atau Password salah.' };
    }

    // Save current user
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
    return { success: true, user };
};

export const logoutUser = () => {
    localStorage.removeItem(CURRENT_USER_KEY);
};

export const getCurrentUser = () => {
    const user = localStorage.getItem(CURRENT_USER_KEY);
    return user ? JSON.parse(user) : null;
};

export const checkAuth = () => {
    return !!localStorage.getItem(CURRENT_USER_KEY);
};
