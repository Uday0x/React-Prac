import { createSlice,nanoid } from "@reduxjs/toolkit";

//craete a initialState
const initialState = {
    todos:[{id:1,"text":"Learn Redux Toolkit"}]
}


export const todoSlice = createSlice({
    name:"todo", //aap "todo" ki jagah chahe toh "superman bhi de skte hai"
    initialState,
    reducers:{ //inside reducers we have property on left and function on right
        addToDo:(state,action)=>{
            const todo ={
                id:nanoid(),
                text:action.payload
            }

            state.todos.push(todo) //todos because we careted todos in the initial state
        },


        removeToDo:(state,action)=>{
            state.todos = state.todos.filter((todo)=>todo.id!==action.payload)
        },
    }
})

export const {addToDo,removeToDo} = todoSlice.actions; //all the reducers here

export default todoSlice.reducer //reducer jsime define hai yeh