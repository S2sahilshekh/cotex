import "dotenv/config";
import { ChatGoogleGenerativeAI } from "@langchain/google-genai"
import { ChatGroq } from "@langchain/groq"

const groq = new ChatGroq({
    model: "openai/gpt-oss-120b",
})
const gemini = new ChatGoogleGenerativeAI({
    model: "gemini-3.5-flash-lite",

})


export const getModel = (agent) => {
    switch (agent) {
        case "coding":
            return gemini;
        default:
            return gemini;
    }
}