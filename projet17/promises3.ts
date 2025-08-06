type PipelineStep<T> = (input: T) => Promise<T>;

class DataPipeline<T>{
    private steps: PipelineStep<T>[] = [];

    addStep(step: PipelineStep<T>):this{
        this.steps.push(step);
        return this;
    }

    async execute(input: T): Promise<T>{
        let result = input;
        for(const step of this.steps){
            result = await step(result);
        }

        return result;
    }
}

interface UserData{
    name?: string;
    email?: string;
}

const pipeline = new DataPipeline<UserData>()
    .addStep(async (data) => {
        if(!data.name) throw new Error("Name is required");
        console.log("Step 1 : ", data);
        return {
            ...data,
            name: data.name.charAt(0).toUpperCase() + data.name.slice(1),
        };
    })
    .addStep(async (data) => {
        console.log("Step 2 : ", data);
        return {
            ...data, email: data.email?.toLowerCase()
        }
    });

(async () => {
    try{
        const result = await pipeline.execute({name: "alice", email: "ALICE@GMAIL.COM"});
        console.log(result);
    }catch(error: Error | unknown){
        console.error(error);
        throw error;
    }
})();