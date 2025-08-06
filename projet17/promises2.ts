interface CacheItem<T>{
    data: T;
    expiresAt: number;
}

class AsyncCache<T>{
    private cache : Map<string, CacheItem<T>> = new Map();

    async set(key: string, data: T, ttl: number): Promise<void>{
        console.log("Setting cache for key : ", key);
        this.cache.set(key, {
            data,
            expiresAt: Date.now() + ttl
        })
        console.log("Cache set for key : ", key);
    }

    async get(key: string): Promise<T | null>{
        const item = this.cache.get(key);
        if(!item) return null;

        if(Date.now() > item.expiresAt){
            this.cache.delete(key);
            return null;
        }
        return item.data;
    }
}

const userCache = new AsyncCache<{id: number; name:string}>();

(async () => {
    await userCache.set("user1", {id: 1, name: "Alice"}, 5000);
    const user = await userCache.get("user1");

    if(user) console.log("user : ", user.name);
})();