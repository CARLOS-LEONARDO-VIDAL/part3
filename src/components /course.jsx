 import Header from "./header"
 import Content from "./content"
 import Total from "./total"
 import Part from "./part"
const Course = ({ course }) => {
  return (
    <div>
      <Header course={course} />
      <Content parts={course.parts} />
      <Total parts={course.parts} />
    </div>
  )
}
 export default Course