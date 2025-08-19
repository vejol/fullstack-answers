import { useState } from 'react'

const Blog = ({ blog, addLike, currentUser, removeBlog }) => {
  const [expanded, setExpanded] = useState(false)

  const blogStyle = {
    paddingTop: 10,
    paddingLeft: 2,
    border: 'solid',
    borderWidth: 1,
    marginBottom: 5
  }

  const canBeRemoved = () => currentUser.username === blog.user.username

  const handleRemove = () => {
    if (window.confirm(`Remove blog ${blog.title} by ${blog.author}?`)) {
      removeBlog(blog)
    }
  }

  return (
    <div style={blogStyle} className="blog">
      {blog.title} {blog.author}{' '}
      <button onClick={() => setExpanded(!expanded)}>
        {expanded ? 'hide' : 'show'}
      </button>
      {expanded && (
        <div>
          {blog.url}
          <div>
            likes {blog.likes}
            <button onClick={() => addLike(blog)}>like</button>
          </div>
          <div>{blog.user.name}</div>
          {canBeRemoved() && <button onClick={handleRemove}>remove</button>}
        </div>
      )}
    </div>
  )
}

export default Blog
