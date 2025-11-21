export const fetchAdvocateDetails = async (id, setAdvocateDetails, setError) => {
    try {
      const response = await fetch(`https://bettercallsaul-backend-2.onrender.com/api/get-advocate-by-id?id=${id}`);
      if (!response.ok) throw new Error(`HTTP error! Status: ${response.status}`);
      const data = await response.json();
      setAdvocateDetails(data);
    } catch (err) {
      console.error("Error retrieving advocate details:", err);
      setError("Failed to fetch advocate details.");
    }
};

