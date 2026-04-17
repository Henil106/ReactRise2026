
// import Footer from "./Footer";




// const Header = (props) => { 
    //     return (
        //         <div>
        //             {/* <h1>Name : {props.Name}</h1>
        //             <h1>Age: {props.Age}</h1>
//             <h1>City : {props.City}</h1> */}

//             <Footer name = "henil"/>
//         </div>
//     );    
// } 
// import {Link} from "react-router-dom";
// import React from "react";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import { UserContext } from "./UserContext"; 
import Blog from "./Blog";

const Header = (props) => {

  const user = useContext(UserContext); 
  const navigate = useNavigate(); 
// const nevigate = useNavigate(); 


  return (
    <nav>
      <h2>My Website</h2>

      <Link to="/">Home</Link> 
      <Link to="/blog">Blog</Link> 
      <br/>
      <Link to="/about">About</Link>
      <br/>
      <Link to="/userData">User Data</Link>
      <br/>
       <Link to="/textChanger">TEXT CHANGER</Link><br />
       <br/>
      <Link to="/todoPage">TODO</Link>
      <br/>
      <Link to="/todoForm">ToDoForm</Link>

      {/* <button onClick= {() => nevigate(-1)}> Go to home page</button> */}
    </nav>
  );
};

export default Header;
