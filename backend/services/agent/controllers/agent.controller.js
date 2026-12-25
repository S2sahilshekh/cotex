import { Graph } from "@langchain/langgraph"
import { graph } from "../graph/graph.js"
import axios from 'axios'

export const agent = async(req, res)=>{
    try {
        // let {conversationId,prompt} = req.body

        const { conversationId, prompt } = req.body ?? {}
        if (!conversationId || !prompt) {
        return res.status(400).json({ message: "conversationId and prompt are required" })
        }


        await axios.post(`${process.env.CHAT_SERVICE}/save-message`,{
          conversationId,role:"user", content:prompt
        })

        const result = await graph.invoke({
            prompt,
            conversationId
        })

        const response = result.aiResponse
        return res.status(200).json(response)

    } catch (error) {
        return res.status(500).json({message: `agent error ${error}`})
    }
}
