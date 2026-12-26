import {createSlice} from '@reduxjs/toolkit'

const conversationSlice = createSlice({
    name:"conversation",
    initialState:{
        conversations:[],
        selectedConversation:null
    },
    reducers:{
        setConversations:(state,action)=>{
            // state.conversations=action.payload            //its original code
            state.conversations = Array.isArray(action.payload)          //correct
            ? action.payload                                             //by 
            : action.payload?.message || []                              //AI
        },
        addConversation:(state,action)=>{
            const conv = action.payload?.message ?? action.payload
            if (conv?._id) {
                state.conversations.unshift(conv)
            }
        },
        setSelectedConversation:(state,action)=>{
            state.selectedConversation = action.payload
                ? (action.payload?.message ?? action.payload)
                : null
        }

    }
})

export const {setConversations,addConversation,setSelectedConversation} = conversationSlice.actions

export default conversationSlice.reducer