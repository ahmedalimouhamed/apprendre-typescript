type UserRole = 'admin' | 'editor' | 'subscriber';

interface BaseUser{
    id: string;
    name: string;
    email: string;
    createdAt: Date;
}

interface AdminUser extends BaseUser{
    role: "admin";
    permissions: string[];
    canImpersonate: boolean;
}

interface EditorUser extends BaseUser{
    role: "editor";
    editedPosts: number;
    canPublish: boolean;
}

interface SubscriberUser extends BaseUser{
    role: "subscriber";
    subscriptionLevel: number;
    lastPaymentDate: Date | null;
}

type User = AdminUser | EditorUser | SubscriberUser;


class UserRepository{
    private users : User[] = [];

    addUser<T extends User>(user: Omit<T, 'id' | 'createdAt'>): T{
        const newUser = {
            ...user, 
            id: this.generateId(),
            createdAt: new Date()
        }as T;

        this.users.push(newUser);
        return newUser;
    }

    isAdmin(user: User): user is AdminUser{
        return user.role === "admin";
    }

    getUserCapabilities(user: User): string{
        switch(user.role){
            case 'admin':
                return `Permissions : ${user.permissions.join(', ')}`;
            case 'editor': 
                return `can publish : ${user.canPublish}, Edited posts: ${user.editedPosts}`;
            case 'subscriber':
                return `Subscription level : ${user.subscriptionLevel}`;
            default: const _exhaustiveCheck: never = user;
            return '';
        }
    }

    getAllAdmins(): AdminUser[]{
        return this.users.filter((user): user is AdminUser => this.isAdmin(user));
    }

    getAllUsers(): User[]{
        return this.users;
    }

    updateUser<T extends UserRole>(
        id: string,
        updates: Partial<Extract<User, {role: T}>>
    ):User | undefined{
        const user = this.users.find(u => u.id === id);
        if(!user) return undefined;

        if('role' in updates && updates.role !== user.role){
            throw new Error("Cannot change user role with this method");
        }

        const updatedUser = {
            ...user, 
            ...updates,
            updatedAt: new Date()
        };

        this.users = this.users.map(u => u.id === id ? updatedUser : u);
        return updatedUser;
    }

    private generateId(): string{
        return Math.random().toString(36).substring(2, 9);
    }
}

const userRepo = new UserRepository();

const admin = userRepo.addUser<AdminUser>({
    name: "Admin User",
    email: "admin@example.com",
    role: "admin",
    permissions: ["create", "read", "update", "delete"],
    canImpersonate: true
});

const editor = userRepo.addUser<EditorUser>({
    name: "Editor User",
    email: "editor@example.com",
    role: "editor",
    editedPosts: 0,
    canPublish: false
});

const subscriber = userRepo.addUser<SubscriberUser>({
    name: "Subscriber User",
    email: "subscriber@example.com",
    role: "subscriber",
    subscriptionLevel: 1,
    lastPaymentDate: new Date()
});

console.log(userRepo.getAllUsers());
console.log('----------------');

if(userRepo.isAdmin(admin)){
    console.log(`Admin permissions : ${admin.permissions.join(', ')}`);
}

const updatedEditor = userRepo.updateUser<'editor'>(editor.id, {
    canPublish: true,
    editedPosts: 5
});

console.log(updatedEditor);
console.log(userRepo.getAllUsers());

