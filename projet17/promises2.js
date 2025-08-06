"use strict";
class AsyncCache {
    constructor() {
        this.cache = new Map();
    }
    async set(key, data, ttl) {
        console.log("Setting cache for key : ", key);
        this.cache.set(key, {
            data,
            expiresAt: Date.now() + ttl
        });
        console.log("Cache set for key : ", key);
    }
    async get(key) {
        const item = this.cache.get(key);
        if (!item)
            return null;
        if (Date.now() > item.expiresAt) {
            this.cache.delete(key);
            return null;
        }
        return item.data;
    }
}
const userCache = new AsyncCache();
(async () => {
    await userCache.set("user1", { id: 1, name: "Alice" }, 5000);
    const user = await userCache.get("user1");
    if (user)
        console.log("user : ", user.name);
})();
