import { Graph } from "@langchain/langgraph"
import { graph } from "../graph/graph.js"

export const agent = async(req, res)=>{
    try {
        let {conversationId,prompt} = req.body
        await axios.post(`${process.env.CHAT_SERVICE}/save-message`,{
          conversationId,role:"user", content:prompt
        })

        const result = await graph.invoke({
            prompt,
            conversationId
        })

        const response = result.aiResponse
        return res.status.json(response)

    } catch (error) {
        return res.status.json({message: `agent error ${error}`})
    }
}
