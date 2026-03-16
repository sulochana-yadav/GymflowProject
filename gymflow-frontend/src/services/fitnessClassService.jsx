const API_URL = "http://localhost:8087/api";

// Get all fitness classes (Member)
export const getFitnessClasses = async () => {
  const response = await fetch(`${API_URL}/member/classes`);
  return response.json();
};

// Create a new fitness class (Admin)
export const createFitnessClass = async (fitnessClass) => {
  const response = await fetch(`${API_URL}/admin/class`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(fitnessClass),
  });

  return response.json();
};

// Book a fitness class (Member)
export const bookFitnessClass = async (classId, memberId) => {
  const response = await fetch(
    `${API_URL}/member/book-class?classId=${classId}&memberId=${memberId}`,
    {
      method: "POST",
    }
  );

  return response.json();
};

// Get bookings for a member
export const getMemberBookings = async (memberId) => {
  const response = await fetch(
    `${API_URL}/member/bookings?memberId=${memberId}`
  );

  return response.json();
};

// Cancel a fitness class (Admin)
export const cancelFitnessClass = async (classId) => {
  const response = await fetch(
    `${API_URL}/admin/class/${classId}/cancel`,
    {
      method: "PUT",
    }
  );

  return response.json();
};

// Mark attendance
export const markAttendance = async (bookingId) => {
  const response = await fetch(
    `${API_URL}/admin/booking/${bookingId}/attend`,
    {
      method: "PUT",
    }
  );

  return response.json();
};