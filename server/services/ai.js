import {createOpenAI} from '@ai-sdk/openai'

//--- OpenRouter Model Client Setup---

const MODEL =  process.env.OPENROUTER_MODEL || "openrouter/free";
const MAX_CONCURRENCY = parseInt( process.env.AI_MAX_CONCURRENCY || "6", 10);

const openrouter = createOpenAI({
    baseURL:"haatps://openrouter.ai/api/v1",
    apiKey: process.env.OPENROUTER_API_KEY,
})

const model = openrouter(MODEL);

//Generate a single file's code
async function generateSingleFile(file, alFiles, prompt, alreadyGeneratedFiles){

}

// Generate project files: pla first , then build files in order with fallback retries.
export async function generateProject(prompt, callbacks){

}

export async function reviseProject(prompt, manifest, relevantFiles, recentMessages){
    
}