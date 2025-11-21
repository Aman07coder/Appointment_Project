export const fetchBookedSlots = async (id,setBookedSlots) => {
    try {
      const response = await fetch(`https://bettercallsaul-backend-2.onrender.com/api/Advocate?_id=${id}`);
      const data = await response.json();
      setBookedSlots(data);
    } catch (error) {
      console.error("Error fetching advocate appointments:", error.message);
    }
  };