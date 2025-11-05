import React, { useState } from "react";

const Main = () => {


  let [course, updateCourse] = useState("Angular");
  return (
    <div>
      <h1>Course:{course}</h1>
      <input type="text" id="coursename" />
      <button
        onClick={() => {
          let courseName = document.getElementById("coursename").value;
          // console.log(courseName)
          updateCourse(courseName);
        }}
      >
        Update
      </button>
      
    </div>
  );
};

export default Main;
