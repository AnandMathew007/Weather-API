import { createSlice } from "@reduxjs/toolkit";
import type { currentLocation } from "../types";

const initialState:currentLocation={
    latitude:0,
    longitude:0,
    name:''
} 
const weatherSlice = createSlice({
    name:'weather',
    initialState,
    reducers:{
        changeLocation:(state,action)=>{
            const data = action.payload
            state.latitude = data.latitude
            state.longitude = data.longitude
            state.name = data.name  
        }   
    }
    
})
export const{changeLocation} = weatherSlice.actions
export default weatherSlice.reducer