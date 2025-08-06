const fetchUserData = (userId: number): Promise<string> => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if(userId === 1){
                resolve("Données de l'utilisateur 1")
            }else{
                reject("Utilisateur non trouvé")
            }
        }, 1000)
    })
}

fetchUserData(1)
    .then(data => console.log(data))
    .catch(error => console.error(error))


const login = (email: string): Promise<string> => {
    return new Promise(resolve => setTimeout(() => resolve("TOKEN_JWT"), 1000));
};

const fetchProfile = (token: string): Promise<{name: string}> => {
    return new Promise(resolve => setTimeout(() => resolve({name: 'Alice'}), 500))
}

login("alice@example.com")
    .then(token => fetchProfile(token))
    .then(profile => console.log(profile.name))
    .catch(error => console.error(error));



interface User {
    id: number;
    name: string;
}

async function fetchUser(id: number): Promise<User>{
    try{
        const response = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);
        if(!response.ok) throw new Error("Erreur HTTP");
        return await response.json();
    }catch(error: Error | unknown){
        console.error(error);
        throw error;
    }
}

(async() => {
    const user = await fetchUser(1);
    console.log("user.name : ", user.name);
})();

async function fetchMultipleUsers(ids: number[]): Promise<User[]>{
    const promises = ids.map(id => fetchUser(id));
    return Promise.all(promises);
}

(async () => {
    const users = await fetchMultipleUsers([1, 2, 3]);
    console.log("users : ", users);
})();

const fetchWithTimeout = (url: string, timeout: number): Promise<Response> => {
    const fetchPromise = fetch(url);
    const timeoutPromise = new Promise<never>((_, reject) =>
        setTimeout(() => reject(new Error("Timeout")), timeout)
    );

    return Promise.race([fetchPromise, timeoutPromise]);
}

(async() => {
    try{
        const response = await fetchWithTimeout("https://jsonplaceholder.typicode.com/users/1", 2000);
        console.log("response avec timeout : ", await response.json());
    }catch(error: Error | unknown){
        console.error("Echec : ", error);
        throw error;
    }
})();


(async () => {
    const results = await Promise.allSettled([fetchUser(1), fetchUser(10)]);
    results.forEach(result => {
        if(result.status === "fulfilled") console.log("result.value : ", result.value);
        else console.error("result.reason : ", result.reason);
    })
})();

interface Post{
    userId: number;
    id: number;
    title: string;
}

async function fetchUserDashboard(userId: number): Promise<{user: User, posts: Post[]}> {
    const [user, posts] = await Promise.all([
        fetchUser(userId),
        fetch(`https://jsonplaceholder.typicode.com/posts?userId=${userId}`)
            .then(res => res.json() as Promise<Post[]>)
    ]);
    return {user, posts};
}

(async () => {
    const dashboard = await fetchUserDashboard(1);
    console.log("******* ", dashboard.user.name, " à écrit ", dashboard.posts.length, " posts")
})();