// import { useState } from "react";
// import { createFitnessClass } from "../../services/fitnessClassService";
// import "../../styles/global.css";

// function CreateFitnessClass() {

//   const [formData, setFormData] = useState({
//     className: "",
//     schedule: "",
//     capacity: "",
//     trainerId: ""
//   });

//   const handleChange = (e) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value
//     });
//   };

//   const handleSubmit = async () => {
//     await createFitnessClass(formData);
//     alert("Fitness Class Created Successfully");
//   };

//   return (
//     <div className="fitness-card">
//       <h2>Create Fitness Class</h2>

//       <input
//         name="className"
//         placeholder="Class Name"
//         onChange={handleChange}
//       />

//       <input
//         name="schedule"
//         type="datetime-local"
//         onChange={handleChange}
//       />

//       <input
//         name="capacity"
//         placeholder="Capacity"
//         onChange={handleChange}
//       />

//       <input
//         name="trainerId"
//         placeholder="Trainer ID"
//         onChange={handleChange}
//       />

//       <button onClick={handleSubmit}>Create Class</button>
//     </div>
//   );
// }

// export default CreateFitnessClass;
import { useState } from "react";
import axios from "axios";

function CreateFitnessClass() {

  const [className, setClassName] = useState("");
  const [trainerName, setTrainerName] = useState("");
  const [capacity, setCapacity] = useState("");

  const handleSubmit = async () => {

    const data = {
      className: className,
      trainerName: trainerName,
      capacity: capacity
    };

    await axios.post("http://localhost:8087/api/admin/class", data);

    alert("Fitness Class Created Successfully");

  };

  return (
    <div>

      <h2>Create Fitness Class</h2>

      <input
        placeholder="Class Name"
        value={className}
        onChange={(e) => setClassName(e.target.value)}
      />

      <input
        placeholder="Trainer Name"
        value={trainerName}
        onChange={(e) => setTrainerName(e.target.value)}
      />

      <input
        placeholder="Capacity"
        value={capacity}
        onChange={(e) => setCapacity(e.target.value)}
      />

      <button onClick={handleSubmit}>
        Create Class
      </button>

    </div>
  );
}

export default CreateFitnessClass;