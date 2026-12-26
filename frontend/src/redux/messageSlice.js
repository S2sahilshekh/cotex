import { createSlice } from '@reduxjs/toolkit'

const messageSlice = createSlice({
    name: "message",
    initialState: {
        messages: [],
    },
    reducers: {
        setMessages: (state, action) => {
            // state.messages=action.payload                   //its original code
            state.messages = Array.isArray(action.payload)                  //correct
                ? action.payload                                            //by
                : action.payload?.messages || action.payload?.message || []  //AI
        },

        addMessage: (state, action) => {
            state.messages.push(action.payload)
        },



    }
})

export const { setMessages, addMessage } = messageSlice.actions

export default messageSlice.reducer