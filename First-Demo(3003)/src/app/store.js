import textSlice from "../text/textSlice"; 
import counterSlice from "../text/counterSlice"; 
import { configureStore } from "@reduxjs/toolkit";
import { usersApi } from "../users/userApi"
import { todosApi } from "../todos/todosApi";

export const store = configureStore ({
    reducer: {
        counter: counterSlice, 
        text: textSlice, 
        [usersApi.reducerPath] : usersApi.reducer, 
        [todosApi.reducerPath] : todosApi.reducer, 

    }, 

    middleware: (getDefaultMiddleware) => 
        getDefaultMiddleware().concat(
            usersApi.middleware,
            todosApi.middleware, 
        ), 

}); 