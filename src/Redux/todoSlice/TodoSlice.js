import { createSlice } from '@reduxjs/toolkit'

const initialState = {
 todolist : [
    {
        id: Math.random(),
        title: "todo item 1",
        description:"description todo item 1",
        isDone : false,
    },
    {
        id: Math.random(),
        title: "todo item 2",
        description:"description todo item 2",
        isDone : false,
    },
    {
        id: Math.random(),
        title: "todo item 3",
        description:"description todo item 3",
        isDone : true,
    },
 ],
};

export const TodoSlice = createSlice({
  name: 'counter',
  initialState,
  reducers: {
    addTask: (state, action) => {
      state.todolist.push({
        id: Date.now(),
        title: action.payload.title,
        description: action.payload.description,
        isDone: false,
      });
    },

    doneTask: (state, action) => {
      let i = state.todolist.findIndex((el) => el.id === action.payload.id);
      state.todolist[i] = {
        ...state.todolist[i],
        isDone: !state.todolist[i].isDone,
      };
    },

    editTask: (state, action) => {
      let i = state.todolist.findIndex((el) => el.id === action.payload.id);
      state.todolist[i] = {
        ...state.todolist[i],
        title: action.payload.title,
        description: action.payload.description,
      };
    },

    // ✅ Ajouter ce reducer
    removeTask: (state, action) => {
      state.todolist = state.todolist.filter(
        (task) => task.id !== action.payload.id
      );
    },
  },
});


export const { addTask , removeTask , doneTask , editTask} = TodoSlice.actions

export default TodoSlice.reducer