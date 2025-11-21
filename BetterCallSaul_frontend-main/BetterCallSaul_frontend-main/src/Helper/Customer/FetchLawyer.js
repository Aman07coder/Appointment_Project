export const fetchLawyer = async (setLawyerArray,location) => {
    const search = location.pathname.split('/')[2].split('%')[0];
    try {
      const response = await fetch(`https://bettercallsaul-backend-2.onrender.com/api/advocates?search=${search}`);
      const NewLayerList = await response.json();
      setLawyerArray(NewLayerList);
    } catch (err) {
      console.error(err);
    }
  };