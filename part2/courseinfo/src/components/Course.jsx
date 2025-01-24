const Header = ({ name }) => <h2>{name}</h2>

const Content = ({ parts }) =>
  parts.map((part) => <Part key={part.id} part={part} />)

const Part = ({ part }) => (
  <p>
    {part.name} {part.exercises}
  </p>
)

const Total = ({ total }) => <strong>total of {total} exercises</strong>

const Course = ({ course }) => (
  <div>
    <Header name={course.name} />
    <Content parts={course.parts} />
    <Total total={course.parts.reduce((s, p) => s + p.exercises, 0)} />
  </div>
)

export default Course
