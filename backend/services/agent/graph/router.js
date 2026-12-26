import { getModel } from "../config/llmModels.js"

export const router = async(state)=>{
    const llm = await getModel("routes")
    const prompt = `you are an agent router.
    
   Available agents:
   
   - chat
   - search
   - coding
   - pdf
   - ppt
   - imageGen

   Rules:

   chat:
   General conversation,
   explaination,
   learning,
   questions.

   search:
   Current EventSource,
   latest information,
   news,
   recent developement,
   internal lookup.

   coding:
   Generate code,
   dddebug code,
   build projects,
   architecture,
   API design.

   pdf:
   Questions about generate PDFs
   or document context.

   ppt:
   Questions about generate ppts
   or ppt context.

   imageGen:
   Generate image,
   create image

   return only one word:

   chat
   search
   coding
   pdf
   ppt
   imageGen

   User query:
   ${state.prompt}`

   const response = await llm.invoke(prompt)
   console.log(response)

   return {
        ...state,
        agent:response.content
                .trim()
                .toLowerCase()
   }

}