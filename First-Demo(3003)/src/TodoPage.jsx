import { useState } from "react";


const ToDoPage = () => {
  const [error, setError] = useState(""); 

  const handleSubmit = (e) => {


    e.preventDefault();

    console.log(e.target.title.value);

    const form = e.target;
    const mySkills = Array.from(form.skills)
                    .filter((val) => val.checked)
                    .map((val) => val.value);
                    

    const data = {
      Title: form.title.value,
      Name: form.name.value, 
      Gender: form.gender.value, 
      Skills: mySkills, 
      Address: form.address.value, 
      Hobbies: form.hobbies.value, 
    };

    if (!data.Title) {
      // alert("Title is required");
      setError("Title is required")
      return;
    }

    // if (!data.Name) {
    //   alert("Name is Required"); 
    //   return; 
    // }

    // if(!data.Gender) {
    //   alert("Gender is Required");
    //   return; 
    // }

    console.log("Data: ", data);
    form.reset();
  };

  return (
    <div>
    

      <h1>ToDo form</h1>
      <form onSubmit={handleSubmit}>
        <label htmlFor="title"> Title (text) : </label>
        <input type="text" name="title" placeholder="What to do?" />
        {error && <p style={{color: "red"}}>{error}</p>}

        <br />

        <label htmlFor="name">Name : </label>
        <input type="text" name="name" placeholder="Enter Your Name"/>


        <label htmlFor="gender">Gender : </label>
        <label>Male</label>
        <input type="radio" name="gender" value="Male"></input>
        <label>Female</label>
        <input type="radio" name="gender" value="Female"></input>

        <br/>

        <label htmlFor = "skills">Skills : </label>
        <input type="checkbox" name="skills" value="HTML"/>
        HTML
        <input type="checkbox" name="skills" value="CSS"/>
        CSS
        <input type="checkbox" name="skills" value="JavaScript"/>
        JavaScript

        <br/>

        <label htmlFor="address">Address : </label>
        <textarea name = "address" rows="4" cols="50"></textarea>

        <br/>

        <label htmlFor="hobbies">Hobbies : </label>
        <select name="hobbies">
          <option value="Travelling">Travelling</option>
          <option value="Reading">Reading</option>
          <option value="Cooking">Cooking</option>
        </select>

        <br/>

        <button type="submit">Submit</button>
      </form>
    </div>
  );
};

export default ToDoPage;
