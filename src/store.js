import { configureStore} from "@reduxjs/toolkit";
import ticketReduce from'./ticketsSlice';
 export const store=configureStore({
    reducer:{
        tickets:ticketReduce
    }
})
