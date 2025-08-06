"use strict";
class DataPipeline {
    constructor() {
        this.steps = [];
    }
    addStep(step) {
        this.steps.push(step);
        return this;
    }
    async execute(input) {
        let result = input;
        for (const step of this.steps) {
            result = await step(result);
        }
        return result;
    }
}
const pipeline = new DataPipeline()
    .addStep(async (data) => {
    if (!data.name)
        throw new Error("Name is required");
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
    };
});
(async () => {
    try {
        const result = await pipeline.execute({ name: "alice", email: "ALICE@GMAIL.COM" });
        console.log(result);
    }
    catch (error) {
        console.error(error);
        throw error;
    }
})();
