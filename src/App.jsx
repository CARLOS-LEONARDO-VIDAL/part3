import Content from "./components /content";
import Part from "./components /part";
import Course from "./components /course";
import Header from "./components /header";
import Total from "./components /total";


const App = () => {
  const course = {
    name: 'Half Stack application development',
    parts: [
      { name: 'Fundamentals of React', exercises: 10 },
      { name: 'Using props to pass data', exercises: 7 },
      { name: 'State of a component', exercises: 14 },
      {name: 'BLEACH', exercises : 11}
    ]
  }

  return (
    <div>
      <Course course={course} />
    </div>
  )
}

export default App;
