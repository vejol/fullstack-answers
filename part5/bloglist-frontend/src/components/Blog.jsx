import { useState } from 'react'

const Blog = ({ blog, addLike }) => {
  const [expanded, setExpanded] = useState(false)

  const blogStyle = {
    paddingTop: 10,
    paddingLeft: 2,
    border: 'solid',
    borderWidth: 1,
    marginBottom: 5
  }

  return (
    <div style={blogStyle}>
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
          {blog.user.name}
        </div>
      )}
    </div>
  )
}

export default Blog
