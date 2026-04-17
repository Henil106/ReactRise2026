import { useNavigate } from "react-router-dom";


const Blog = () => {
  const nevigate = useNavigate(); 
  return (
    <div>
      <h1>Blog Page</h1>
      <p>This is the blog section.</p>
      <button onClick= {() => nevigate(-1)}> Go to home page</button>
    </div>
  );
};

export default Blog;