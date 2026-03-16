// import { useState } from "react";
// import { bookFitnessClass } from "../../services/fitnessClassService";
// import "../../styles/global.css";

// function BookFitnessClass() {

//   const [classId, setClassId] = useState("");
//   const [memberId, setMemberId] = useState("");

//   const handleBook = async () => {
//     await bookFitnessClass(classId, memberId);
//     alert("Class Booked Successfully");
//   };

//   return (
//     <div className="fitness-card">

//       <h2>Book Fitness Class</h2>

//       <input
//         placeholder="Class ID"
//         value={classId}
//         onChange={(e) => setClassId(e.target.value)}
//       />

//       <input
//         placeholder="Member ID"
//         value={memberId}
//         onChange={(e) => setMemberId(e.target.value)}
//       />

//       <button onClick={handleBook}>Book Class</button>

//     </div>
//   );
// }

// export default BookFitnessClass;
import { useState } from "react";
import axios from "axios";

function BookFitnessClass() {

  const [classId, setClassId] = useState("");
  const [memberId, setMemberId] = useState("");

  const handleBook = async () => {

    await axios.post(
      `http://localhost:8087/api/member/book-class?classId=${classId}&memberId=${memberId}`
    );

    alert("Class Booked Successfully");

  };

  return (
    <div>

      <h2>Book Fitness Class</h2>

      <input
        placeholder="Class ID"
        value={classId}
        onChange={(e) => setClassId(e.target.value)}
      />

      <input
        placeholder="Member ID"
        value={memberId}
        onChange={(e) => setMemberId(e.target.value)}
      />

      <button onClick={handleBook}>
        Book Class
      </button>

    </div>
  );
}

export default BookFitnessClass;