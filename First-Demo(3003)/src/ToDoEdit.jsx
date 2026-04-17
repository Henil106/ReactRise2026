// import { useForm } from "react-hook-form";
// import { z } from "zod";
// import { zodResolver } from "@hookform/resolvers/zod";
// import { useAddTodoMutation, useDeleteTodoMutation } from "../API/todosApi/todosApi";
// import { useGetTodosQuery } from "../API/todosApi/todosApi";

import { useForm } from 'react-hook-form'; 
import { z } from 'zod';
import { zodResolver } from "@hookform/resolvers/zod";
import { useAddTodoMutation, useDeleteTodoMutation, useGetTodoByIdQuery} from './todos/todosApi';
import { useGetTodosQuery, useUpdateTodoMutation } from "./todos/todosApi";
import { Link, useParams, useNavigate } from "react-router-dom";
import { useEffect } from 'react';


const schema = z.object({
  title : z.string().min(1, "Title is required"),
  name : z.string().min(1, "Name is Required"), 

  skills: z.array(z.string()).min(1, "At least one skill is required"),
}); 


const ToDoEdit = () => {


  
  const { id } = useParams()  
  console.log(id); 

  const navigate = useNavigate(); 
  const{
    data: todo, 
    isLoading, 
    isError, 
    error,
  } = useGetTodoByIdQuery (id, {skip : !id}); 

  const [updateTodo] = useUpdateTodoMutation(); 


  
  const {register, handleSubmit, reset, formState: { errors }} = useForm({
    resolver: zodResolver(schema),
    defaultValues : {
      skills: [], 
    },
  });  

  useEffect(() => {
    if (!todo) return; 
    reset( {
        title: todo.title ?? "", 
        skills: Array.isArray(todo.skills) ? todo.skills : [], 
        // name: todo.name ?? "", 

    }); 

  }, [todo, reset]); 

  


  const [addTodo, { isLoading: isAddLoading, isError: isAddError, error: addError }] = useAddTodoMutation();
  const [deleteTodo, { isLoading: isDeleting }] = useDeleteTodoMutation();
  const { data: todos, isLoading: isTodosLoading, isFetching, error: fetchError } = useGetTodosQuery();

  
  // const onSubmit = async (data) => {
  //     console.log(data); 
  //     reset();
  //   }
    
    console.log(errors); 
    
    const onSubmit = async (data) => {

    //   if(!todo) return ; 
    //   await updateTodo({
    //     id, 
    //     body: {
    //       ...todo, 
    //       title: data.title, 
    //       skills: data.skills ?? [], 
    //     }, 

    //   }).unwrap(); 
    //   navigate("/todoForm"); 
      





      const result = await updateTodo({
        id,
        body: {

          title: data.title, 
          skills: data.skills ?? [], 
        }
      }).unwrap();
      navigate("/todoForm"); 
      console.log("Todo added successfully:", result); 
      reset(); 
     }
    
    return (
      <div>
      {/* {!isLoading && !isError && (!todos || todos.length === 0) && <p>No todos yet.</p>}
    
      {!isLoading && !isError && todos && todos.length > 0 && (
        todos.map((t) => (
          <li key = {t._id} style={{marginBottom: 8}}>
            <div>
              <strong>{t.title}</strong>
    
              <Link to={`/todo/edit/${t._id}`}>Edit</Link>
              <button type = 'button' onClick={() => deleteTodo(t._id)} disabled = {isDeleting}>
                        Delete
              </button>
            </div>
          </li>
        ))
      )}
     */}

      <h1>ToDo form</h1>
      <form onSubmit={handleSubmit(onSubmit)}>
        <label htmlFor="title"> Title (text) : </label>
        <input type="text" {...register("title", {required: true})} placeholder="What to do?" />
         {errors.title && <p style={{color: "red"}}>{errors.title.message}</p>}

        <br />

        <label htmlFor="name">Name : </label>
        <input type="text" {...register("name")} placeholder="Enter Your Name"/>
         {errors.name && <p style={{color: "red"}}>{errors.name.message}</p>}


        <label htmlFor="gender">Gender : </label>
        <label>Male</label>
        <input type="radio" {...register("gender")} value="Male"></input>
        <label>Female</label>
        <input type="radio" {...register("gender")} value="Female"></input>

      

        <br/>

        <label htmlFor = "skills">Skills : </label>
        <input type="checkbox" {...register("skills")} value="HTML"/>
        HTML
        <input type="checkbox" {...register("skills")} value="CSS"/>
        CSS
        <input type="checkbox" {...register("skills")} value="JavaScript"/>
        JavaScript
         {errors.skills && <p style={{color: "red"}}>{errors.skills.message}</p>}

        <br/>

        <label htmlFor="address">Address : </label>
        <textarea {...register("address")} rows="4" cols="50"></textarea>

        <br/>

        <label htmlFor="hobbies">Hobbies : </label>
        <select {...register("Hobbies")}>
          <option value="Travelling">Travelling</option>
          <option value="Reading">Reading</option>
          <option value="Cooking">Cooking</option>
        </select>

        <br/>

        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default ToDoEdit



