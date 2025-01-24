const Header = ({ name }) => <h1>{name}</h1>

const Content = ({ parts }) =>
  parts.map((part) => <Part key={part.id} part={part} />)

const Part = ({ part }) => (
  <p>
    {part.name} {part.exercises}
  </p>
)

// const Total = (props) => <p>Number of exercises {props.total}</p>

const Course = ({ course }) => {
  return (
    <div>
      <Header name={course.name} />
      <Content parts={course.parts} />
      {/* <Total
        total={
          course.parts[0].exercises +
          course.parts[1].exercises +
          course.parts[2].exercises
        }
      /> */}
    </div>
  )
}

const App = () => {
  const course = {
    name: 'Half Stack application development',
    id: 1,
    parts: [
      {
        name: 'Fundamentals of React',
        exercises: 10,
        id: 1,
      },
      {
        name: 'Using props to pass data',
        exercises: 7,
        id: 2,
      },
      {
        name: 'State of a component',
        exercises: 14,
        id: 3,
      },
      {
        name: 'Redux',
        exercises: 11,
        id: 4,
      },
    ],
  }

  return (
    <div>
      <Course course={course} />
    </div>
  )
}

export default App

// const App = () => {
//   const course = {
//     name: 'Half Stack application development',
//     parts: [
//       {
//         name: 'Fundamentals of React',
//         exercises: 10,
//       },
//       {
//         name: 'Using props to pass data',
//         exercises: 7,
//       },
//       {
//         name: 'State of a component',
//         exercises: 14,
//       },
//     ],
//   }

//   return (
//     <div>
//       <Header course={course.name} />
//       <Content parts={course.parts} />
//       <Total
//         total={
//           course.parts[0].exercises +
//           course.parts[1].exercises +
//           course.parts[2].exercises
//         }
//       />
//     </div>
//   )
// }

// export default App
