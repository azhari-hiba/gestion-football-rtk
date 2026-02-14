import { createSlice } from "@reduxjs/toolkit";
const initialState=[
    {id:'1',titre:'Maroc vs Argentine',ticketDay:'2030-02-15',price:'200'},
    {id:'2',titre:'Bresil vs Palestine',ticketDay:'2030-02-18',price:'150'}
];
const ticketSlice=createSlice({
    name:"tickets",
    initialState,
    reducers:
    {ADD_TICKET:(State,action)=>{
        State.push(action.payload)
    }

    }
});
export const{ADD_TICKET}=ticketSlice.actions;
export default ticketSlice.reducer