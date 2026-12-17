import { configureStore, createSlice } from '@reduxjs/toolkit';
const explorerSlice = createSlice({name:'explorer',initialState:{saved:[],activeFilter:'All'},reducers:{toggleSaved(state,action){const id=action.payload;state.saved=state.saved.includes(id)?state.saved.filter(x=>x!==id):[...state.saved,id]},setFilter(state,action){state.activeFilter=action.payload}}});
export const {toggleSaved,setFilter}=explorerSlice.actions;
export const store=configureStore({reducer:{explorer:explorerSlice.reducer}});
