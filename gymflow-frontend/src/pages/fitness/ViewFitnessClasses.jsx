// // // import { useEffect, useState } from "react";
// // // import {
// // //   getFitnessClasses,
// // //   cancelFitnessClass
// // // } from "../../services/fitnessClassService";
// // // import "../../styles/global.css";

// // // function ViewFitnessClasses() {

// // //   const [classes, setClasses] = useState([]);

// // //   useEffect(() => {
// // //     loadClasses();
// // //   }, []);

// // //   const loadClasses = async () => {
// // //     const data = await getFitnessClasses();
// // //     setClasses(data);
// // //   };

// // //   const handleCancel = async (id) => {
// // //     await cancelFitnessClass(id);
// // //     loadClasses();
// // //   };

// // //   return (
// // //     <div className="fitness-card">
// // //       <h2>Fitness Classes</h2>

// // //       <table className="fitness-table">

// // //         <thead>
// // //           <tr>
// // //             <th>ID</th>
// // //             <th>Name</th>
// // //             <th>Schedule</th>
// // //             <th>Capacity</th>
// // //             <th>Status</th>
// // //             <th>Action</th>
// // //           </tr>
// // //         </thead>

// // //         <tbody>
// // //           {classes.map((c) => (
// // //             <tr key={c.id}>
// // //               <td>{c.id}</td>
// // //               <td>{c.className}</td>
// // //               <td>{c.schedule}</td>
// // //               <td>{c.capacity}</td>
// // //               <td>{c.classStatus}</td>
// // //               <td>
// // //                 <button
// // //                   className="cancel-btn"
// // //                   onClick={() => handleCancel(c.id)}
// // //                 >
// // //                   Cancel
// // //                 </button>
// // //               </td>
// // //             </tr>
// // //           ))}
// // //         </tbody>

// // //       </table>
// // //     </div>
// // //   );
// // // }

// // // export default ViewFitnessClasses;
// // import { useEffect, useState } from "react";
// // import axios from "axios";

// // function ViewFitnessClasses() {

// //   const [classes, setClasses] = useState([]);

// //   useEffect(() => {
// //     loadClasses();
// //   }, []);

// //   const loadClasses = async () => {

// //     const response = await axios.get(
// //       "http://localhost:8087/api/member/classes"
// //     );

// //     setClasses(response.data);

// //   };

// //   return (
// //     <div>

// //       <h2>Fitness Classes</h2>

// //       <table border="1">

// //         <thead>
// //           <tr>
// //             <th>ID</th>
// //             <th>Class Name</th>
// //             <th>Trainer</th>
// //             <th>Capacity</th>
// //           </tr>
// //         </thead>

// //         <tbody>

// //           {classes.map((c) => (
// //             <tr key={c.id}>

// //               <td>{c.id}</td>
// //               <td>{c.className}</td>
// //               <td>{c.trainerName}</td>
// //               <td>{c.capacity}</td>

// //             </tr>
// //           ))}

// //         </tbody>

// //       </table>

// //     </div>
// //   );
// // }

// // export default ViewFitnessClasses;
// import { useEffect, useState } from "react";
// import { getFitnessClasses } from "../../services/fitnessClassService";

// function ViewFitnessClasses() {

//   const [classes, setClasses] = useState([]);

//   useEffect(() => {
//     loadClasses();
//   }, []);

//   const loadClasses = async () => {
//     const data = await getFitnessClasses();
//     setClasses(data);
//   };

//   return (
//     <div>

//       <h2>Fitness Classes</h2>

//       <table border="1">

//         <thead>
//           <tr>
//             <th>ID</th>
//             <th>Class Name</th>
//             <th>Capacity</th>
//             <th>Status</th>
//           </tr>
//         </thead>

//         <tbody>

//           {classes.map((c) => (
//             <tr key={c.id}>
//               <td>{c.id}</td>
//               <td>{c.className}</td>
//               <td>{c.capacity}</td>
//               <td>{c.classStatus}</td>
//             </tr>
//           ))}

//         </tbody>

//       </table>

//     </div>
//   );
// }

// export default ViewFitnessClasses;
import { useEffect, useState } from "react";
import { getFitnessClasses } from "../../services/fitnessClassService";
import "../../styles/global.css";

function ViewFitnessClasses() {

  const [classes, setClasses] = useState([]);

  useEffect(() => {
    loadClasses();
  }, []);

  const loadClasses = async () => {
    const data = await getFitnessClasses();
    setClasses(data);
  };

  return (
    <div className="fitness-container">

      <div className="card">

        <div className="page-header">
          <h1>Fitness Classes</h1>
          <p>Browse available gym classes</p>
        </div>

        <table className="fitness-table">

          <thead>
            <tr>
              <th>ID</th>
              <th>Class Name</th>
              <th>Capacity</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>

            {classes.map((c) => (
              <tr key={c.id}>
                <td>{c.id}</td>
                <td>{c.className}</td>
                <td>{c.capacity}</td>
                <td>
                  <span className="badge badge-blue">
                    {c.classStatus || "ACTIVE"}
                  </span>
                </td>
              </tr>
            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}

export default ViewFitnessClasses;