export const FetchAppAndPayData = async (setloading,dispatch,SetAdvocateAppointment,SetAdvocatePayment,SetCustomerAppointment,SetCustomerPayment,role,email) => {
      try {
        setloading(true)
        const response = await fetch(`https://bettercallsaul-backend-2.onrender.com/api/${role}?email=${email}`);
       
        const data = await response.json();
        if (response.ok) {
          if (role === "Advocate") {
            dispatch(SetAdvocateAppointment({Appointments: data.appointments, AppointmentFees: data.AppointmentFees}));
            dispatch(SetAdvocatePayment({Payments: data.payments}));
          } else {
            dispatch(SetCustomerAppointment({Appointments: data.appointments}));
            dispatch(SetCustomerPayment({Payments: data.payments}));
          }
        }
      } catch (err) {
        console.log(err)
      }finally{
        setloading(false)
      }
    };
