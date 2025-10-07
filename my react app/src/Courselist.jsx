import Course from "./course.jsx";
import { useEffect, useState } from "react";

function Courselist() {
  const [courses, setcourses] = useState(null);
  const [dummy, setdummy] = useState(true);
  const [newData, setNewData] = useState(0);

  useEffect(() => {
    const data = async () => {
      try {
        await fetch("http://localhost:3000/courses")
          .then((response) => {
            console.log("API Response", response);
            return response.json();
          })
          .then((data) => setcourses(data));
      } catch (error) {
        console.log("error", error);
      }
    };
    data();
  }, [newData]);

  function handleDelete(id) {
    const newcourses = courses.filter((item) => item.id != id);
    setcourses(newcourses);
  }
  if (!courses) {
    return <></>;
  }

  const coureseslist = courses.map((item, index) => {
    return (
      <Course
        key={index}
        name={item.name}
        price={item.price}
        rating={item.rating}
        image={item.image}
        delete={handleDelete}
        id={item.id}
      />
    );
  });
  return (
    <>
      {coureseslist}
      <button
        onClick={() => {
          setdummy(false);
        }}
      >
        Dummybtn
      </button>
      <button
        onClick={() => {
          setNewData((prev) => prev + 1);
        }}
      >
        newData {newData}
      </button>
    </>
  );
}
export default Courselist;
//npx json-server --watch data/Dummydata.json --port 3000 --static ./data
