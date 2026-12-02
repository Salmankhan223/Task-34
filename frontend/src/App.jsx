
import { useEffect, useState } from "react";

import UserForm from "./components/UserForm";
import PostForm from "./components/PostForm";
import PostList from "./components/PostList";

import {
  createUser,
  getUsers,
  createPost,
  getPosts,
} from "./services/api";

import "./App.css";

function App() {
  const [users, setUsers] = useState([]);
  const [posts, setPosts] = useState([]);
  const [message, setMessage] = useState("");

  // Fetch Users and Posts
  const fetchData = async () => {
    try {
      const userResponse = await getUsers();
      const postResponse = await getPosts();

      setUsers(userResponse.data.users);
      setPosts(postResponse.data.posts);
    } catch (error) {
      setMessage("Unable to load data. Please check backend.");
      console.log(error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Add User
  const handleAddUser = async (userData) => {
    try {
      await createUser(userData);
      setMessage("User created successfully!");
      await fetchData();
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Failed to create user"
      );
      throw error;
    }
  };

  // Add Post
  const handleAddPost = async (postData) => {
    try {
      await createPost(postData);
      setMessage("Post created successfully!");
      await fetchData();
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Failed to create post"
      );
      throw error;
    }
  };

  return (
    <div className="app">
      <header>
        <h1>Schema Reference</h1>
        <p>Manage users and their posts</p>
      </header>

      {message && <p className="message">{message}</p>}

      <div className="forms-container">
        <UserForm onAddUser={handleAddUser} />

        <PostForm
          users={users}
          onAddPost={handleAddPost}
        />
      </div>

      <PostList posts={posts} />
    </div>
  );
}

export default App;
