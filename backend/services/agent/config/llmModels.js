import { ChatGroq } from "@langchain/groq"
import {ChatGoogleGenerativeAi} from '@langchain/google-genai'

const groq = new ChatGroq({
    model: "openai/gpt-oss-120b",
})
const gemini = new ChatGoogleGenerativeAi({
    model: "gemini-2.5-flash",
})


export const getModel = (agent)=>{
    switch (agent) {
        case "coding":
            return "gemini";
        default:
            return "groq";
    }
}