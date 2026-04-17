import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react"; 

const baseQuery = fetchBaseQuery({
    baseUrl: `https://crudcrud.com/api/${import.meta.env.VITE_CRUDCRUD_API_HASH}/`,
});

export const todosApi = createApi({
    reducerPath: "todosApi",
    baseQuery,
    tagTypes: ["Todo"],

    endpoints: (builder) => ({


        getTodos: builder.query({
            query: () => "todos",
            providesTags: ["Todo"],
        }),

        addTodo: builder.mutation({
            query: (body) => ({
                url: "todos",
                method: "POST",
                body,
            }),
            invalidatesTags: ["Todo"],
        }),

  
        getTodoById: builder.query({
            query: (id) => `todos/${id}`,
        }),

       
        updateTodo: builder.mutation({
            query: ({ id, body }) => ({
                url: `todos/${id}`,
                method: "PUT",
                body,
            }),
            invalidatesTags: ["Todo"],
        }),

       
        deleteTodo: builder.mutation({
            query: (id) => ({
                url: `todos/${id}`,
                method: "DELETE",
            }),
            invalidatesTags: ["Todo"],
        }),
    }),
});

export const {
    useGetTodosQuery,
    useAddTodoMutation,
    useDeleteTodoMutation,
    useGetTodoByIdQuery,
    useUpdateTodoMutation,
} = todosApi;