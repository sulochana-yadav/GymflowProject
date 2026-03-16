// import { useState } from "react";
// import { getMemberBookings } from "../../services/fitnessClassService";
// import "../../styles/global.css";

// function MemberBookings() {

//   const [memberId, setMemberId] = useState("");
//   const [bookings, setBookings] = useState([]);

//   const searchBookings = async () => {
//     const data = await getMemberBookings(memberId);
//     setBookings(data);
//   };

//   return (
//     <div className="fitness-card">

//       <h2>My Bookings</h2>

//       <input
//         placeholder="Member ID"
//         value={memberId}
//         onChange={(e) => setMemberId(e.target.value)}
//       />

//       <button onClick={searchBookings}>Search</button>

//       <table className="fitness-table">

//         <thead>
//           <tr>
//             <th>Booking ID</th>
//             <th>Class</th>
//             <th>Date</th>
//             <th>Attended</th>
//           </tr>
//         </thead>

//         <tbody>
//           {bookings.map((b) => (
//             <tr key={b.id}>
//               <td>{b.id}</td>
//               <td>{b.fitnessClass.id}</td>
//               <td>{b.bookingDate}</td>
//               <td>{b.attended.toString()}</td>
//             </tr>
//           ))}
//         </tbody>

//       </table>
//     </div>
//   );
// }

// export default MemberBookings;
import { useState } from "react";
import axios from "axios";

function MemberBookings() {

  const [memberId, setMemberId] = useState("");
  const [bookings, setBookings] = useState([]);

  const searchBookings = async () => {

    const res = await axios.get(
      `http://localhost:8087/api/member/bookings?memberId=${memberId}`
    );

    setBookings(res.data);

  };

  return (
    <div>

      <h2>My Bookings</h2>

      <input
        placeholder="Member ID"
        value={memberId}
        onChange={(e) => setMemberId(e.target.value)}
      />

      <button onClick={searchBookings}>
        Search
      </button>

      <ul>
        {bookings.map((b) => (
          <li key={b.id}>
            Booking ID: {b.id}
          </li>
        ))}
      </ul>

    </div>
  );
}

export default MemberBookings;