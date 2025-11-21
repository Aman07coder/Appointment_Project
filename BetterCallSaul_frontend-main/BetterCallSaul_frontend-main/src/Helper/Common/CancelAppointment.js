import { toast } from "react-toastify";
export const CancelAppointment = async (index,setcanceling,SetRefresh,Refresh,role,email,CounterEmail, day, time) => {
    try {
      const data = {
        CustomerEmail: role === "Advocate" ? CounterEmail : email,
        AdvocateEmail: role === "Advocate" ? email : CounterEmail,
        Day: day,
        Time: time,
      };
      setcanceling(index)
      const response=await fetch('https://bettercallsaul-backend-2.onrender.com/api/cancel-appointment',
        { 
          method: "DELETE", 
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(data),
        }
      )
      if(response.ok){
        toast.success("appointment Cancelled Sucessfully")
        SetRefresh(!Refresh)
        setcanceling(-1)
      }
    } catch (error) {
      toast.error("There is some error")
      console.log(error);
    }
  };
