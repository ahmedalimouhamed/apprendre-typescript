"use strict";
class UserRepository {
    constructor() {
        this.users = [];
    }
    addUser(user) {
        const newUser = Object.assign(Object.assign({}, user), { id: this.generateId(), createdAt: new Date() });
        this.users.push(newUser);
        return newUser;
    }
    isAdmin(user) {
        return user.role === "admin";
    }
    getUserCapabilities(user) {
        switch (user.role) {
            case 'admin':
                return `Permissions : ${user.permissions.join(', ')}`;
            case 'editor':
                return `can publish : ${user.canPublish}, Edited posts: ${user.editedPosts}`;
            case 'subscriber':
                return `Subscription level : ${user.subscriptionLevel}`;
            default:
                const _exhaustiveCheck = user;
                return '';
        }
    }
    getAllAdmins() {
        return this.users.filter((user) => this.isAdmin(user));
    }
    getAllUsers() {
        return this.users;
    }
    updateUser(id, updates) {
        const user = this.users.find(u => u.id === id);
        if (!user)
            return undefined;
        if ('role' in updates && updates.role !== user.role) {
            throw new Error("Cannot change user role with this method");
        }
        const updatedUser = Object.assign(Object.assign(Object.assign({}, user), updates), { updatedAt: new Date() });
        this.users = this.users.map(u => u.id === id ? updatedUser : u);
        return updatedUser;
    }
    generateId() {
        return Math.random().toString(36).substring(2, 9);
    }
}
const userRepo = new UserRepository();
const admin = userRepo.addUser({
    name: "Admin User",
    email: "admin@example.com",
    role: "admin",
    permissions: ["create", "read", "update", "delete"],
    canImpersonate: true
});
const editor = userRepo.addUser({
    name: "Editor User",
    email: "editor@example.com",
    role: "editor",
    editedPosts: 0,
    canPublish: false
});
const subscriber = userRepo.addUser({
    name: "Subscriber User",
    email: "subscriber@example.com",
    role: "subscriber",
    subscriptionLevel: 1,
    lastPaymentDate: new Date()
});
console.log(userRepo.getAllUsers());
console.log('----------------');
if (userRepo.isAdmin(admin)) {
    console.log(`Admin permissions : ${admin.permissions.join(', ')}`);
}
const updatedEditor = userRepo.updateUser(editor.id, {
    canPublish: true,
    editedPosts: 5
});
console.log(updatedEditor);
console.log(userRepo.getAllUsers());
