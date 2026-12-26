import { createSlice } from '@reduxjs/toolkit'

const conversationSlice = createSlice({
    name: "conversation",
    initialState: {
        conversations: [],
        selectedConversation: null
    },
    reducers: {
        setConversations: (state, action) => {
            // state.conversations=action.payload            //its original code
            state.conversations = Array.isArray(action.payload)          //correct
                ? action.payload                                             //by 
                : action.payload?.message || []                              //AI
        },
        addConversation: (state, action) => {
            const conv = action.payload?.message ?? action.payload
            if (conv?._id) {
                state.conversations.unshift(conv)
            }
        },
        setSelectedConversation: (state, action) => {
            state.selectedConversation = action.payload
                ? (action.payload?.message ?? action.payload)
                : null
        },


        setConvTitle: (state, action) => {
            const { title, conversationId } = action.payload
            state.conversations = state.conversations.map((conv) => (
                conv._id == conversationId ? (
                    { ...conv, title }
                ) : conv
            ))

            if (state.selectedConversation?._id == conversationId) {
                state.selectedConversation = { ...state.selectedConversation, title }
            }
        }


    }
})

export const { setConversations, addConversation, setSelectedConversation, setConvTitle } = conversationSlice.actions

export default conversationSlice.reducer