
function PostForm({ users, onAddPost }) {
  const handleSubmit = async (e) => {
    e.preventDefault();

    const form = e.target;

    const title = form.title.value;
    const content = form.content.value;
    const userId = form.userId.value;

    if (!title || !content || !userId) {
      alert("Please fill all fields");
      return;
    }

    await onAddPost({ title, content, userId });

    form.reset();
  };

  return (
    <div className="form-card">
      <h2>Create Post</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="title"
          placeholder="Enter post title"
        />

        <textarea
          name="content"
          placeholder="Enter post content"
          rows="4"
        />

        <select name="userId" defaultValue="">
          <option value="" disabled>
            Select User
          </option>

          {users.map((user) => (
            <option key={user._id} value={user._id}>
              {user.name} ({user.email})
            </option>
          ))}
        </select>

        <button type="submit">Add Post</button>
      </form>
    </div>
  );
}

export default PostForm;
