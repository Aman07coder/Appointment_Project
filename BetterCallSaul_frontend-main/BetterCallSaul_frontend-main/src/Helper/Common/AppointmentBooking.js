import { toast } from "react-toastify";
export const handleAppointmentBooking = async (params) => {
    if (!params.selectedSlotDay || !params.selectedSlotTime) {
      toast.error("Please select a day and time slot.");
      return;
    }
  
    try {
      params.SetIsBooking(true)
      const response = await fetch("https://bettercallsaul-backend-2.onrender.com/api/appointment-booking", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
          AdvocateImage: params.advocateDetails.image,
          AdvocateName: params.advocateDetails.name,
          CustomerName: params.username,
          CustomerImage: params.userimage,
          CustomerEmail: params.useremail,
          CustomerId: params._id,
          AdvocateEmail: params.advocateDetails.email,
          AdvocateId: params.id,
          Day: params.selectedSlotDay,
          Time: params.selectedSlotTime,
        }),
      });
      const isJson = response.headers.get("content-type")?.includes("application/json");
      const result = isJson ? await response.json() : null;
  
      if (result?.booked) {
        params.SetIsBooking(false)
        toast.info("You already have an appointment booked at this time!");
        return;
      }
  
      if (!response.ok) {
        params.SetIsBooking(false)
        toast.error('Error Booking Appointment')
        return 
      }
      toast.success("Appointment booked successfully!");
      params.SetIsBooking(false)
      params.setRefresh(!params.refresh);
    } catch (error) {
      console.error("Error booking appointment:", error);
      toast.error("Something went wrong. Please try again.");
    }
  };