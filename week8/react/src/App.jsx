// App.jsx
import { useState } from "react";      // keep this if it was already there
import "./App.css";                     // your CSS file
import StudentCard from "./StudentCard"; // import your component

function App() {
  return (
    <div>
      <h1>Student List</h1>

      <StudentCard 
        name="Amina Ali"
        course="Software Engineering"
        age={20}
      />

      <StudentCard 
        name="John Mwangi"
        course="Computer Science"
        age={22}
      />

      <StudentCard 
        name="Fatima Hassan"
        course="Information Technology"
        age={19}
      />

    </div>
  );
}

export default App;