
function PostList({ posts }) {
  return (
    <div className="posts-section">
      <h2>All Posts</h2>

      {posts.length === 0 ? (
        <p>No posts available yet.</p>
      ) : (
        posts.map((post) => (
          <div className="post-card" key={post._id}>
            <h3>{post.title}</h3>

            <p>{post.content}</p>

            <div className="user-info">
              <strong>Posted By:</strong>{" "}
              {post.user ? post.user.name : "Unknown User"}

              <br />

              <strong>Email:</strong>{" "}
              {post.user ? post.user.email : "N/A"}
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default PostList;
