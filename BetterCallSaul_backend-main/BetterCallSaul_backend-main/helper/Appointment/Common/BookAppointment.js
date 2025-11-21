const Advocate = require("../Advocate/Schema.js");
const Customer = require("../Customer/Schema.js")

const BookAppointment = async (req, res) => {
  try {
    const {
      CustomerEmail,
      CustomerId,
      AdvocateEmail,
      AdvocateImage,
      AdvocateName,
      CustomerName,
      CustomerImage,
      AdvocateId,
      Day,
      Time
    } = req.body;
    // Validate required fields
    if (!(CustomerEmail || CustomerId) || !(AdvocateEmail || AdvocateId) || !Day || !Time) {

      return res.status(400).send("Error: Missing required fields for appointment booking");
    }
   
    // Parse Day as a Date object
    const parsedDay = new Date(`${Day}T00:00:00Z`);
    const [hours, minutes] = Time.split(':').map(num => parseInt(num, 10));
    parsedDay.setHours(hours);
    parsedDay.setMinutes(minutes);
 
    // Appointment details for Advocate and Customer
    const AppointmentDetailForAdvocate = {
      time: Time,
      booked: true,
      status: "Pending",
      client: {
        image: CustomerImage,
        name: CustomerName,
        email: CustomerEmail,
        _id: CustomerId,
        paymentStatus: true
      }
    };

    const AppointmentDetailForCustomer = {
      time: Time,
      booked: true,
      status: "Pending",
      Advocate: {
        image: AdvocateImage,
        name: AdvocateName,
        email: AdvocateEmail,
        _id: AdvocateId,
        paymentStatus: true
      }
    };

    // ************************ Handling Advocate's Appointment ************************
    let advocate = await Advocate.findOne({ email: AdvocateEmail });

    if (!advocate) {
      advocate = new Advocate({
        _id: AdvocateId,
        email: AdvocateEmail,
        appointments: []
      });
    }
    // Check for the specific day entry
    let DayEntry = advocate.appointments.find(appointment => appointment.day.toISOString() === parsedDay.toISOString());
    if (!DayEntry) {
      // If no day entry exists, create a new one with initialized slots array and directly add the appointment details
      DayEntry = {
        day: parsedDay,
        slots: [AppointmentDetailForAdvocate] // Add the appointment slot directly during creation
      };
      advocate.appointments.push(DayEntry);
    } else {
      // If DayEntry exists, check for duplicate time slot
      const existingSlot = DayEntry.slots.find(slot => slot.time === Time);
      if (existingSlot) {
        console.log("hello")
        return res.status(400).send("Error: Slot already booked for this time");
      }
      // Add the new appointment slot to the existing slots
      DayEntry.slots.push(AppointmentDetailForAdvocate);
    }

    // ************************ Handling Customer's Appointment ************************
    let customer = await Customer.findOne({ email: CustomerEmail });

    if (!customer) {
      customer = new Customer({
        _id: CustomerId,
        email: CustomerEmail,
        appointments: []
      });
    }

    // Check for the specific day entry
    let CustomerDayEntry = customer.appointments.find(appointment => appointment.day.toISOString() === parsedDay.toISOString());
    if (!CustomerDayEntry) {
      // If no day entry exists, create a new one with initialized slots array and directly add the appointment details
      CustomerDayEntry = {
        day: parsedDay,
        slots: [AppointmentDetailForCustomer] // Add the appointment slot directly during creation
      };
      customer.appointments.push(CustomerDayEntry);
    } else {
      // If DayEntry exists, check for duplicate time slot
      const existingCustomerSlot = CustomerDayEntry.slots.find(slot => slot.time === Time);
      if (existingCustomerSlot) {
        return res.status(400).send({ message: "Error: Customer already has an appointment booked at this time", booked: true });
      }
      // Add the new appointment slot to the existing slots
      CustomerDayEntry.slots.push(AppointmentDetailForCustomer);
    }
    await customer.save();
    await advocate.save();
    // Success Response
    res.status(200).send("Appointment booked successfully");
  } catch (error) {
    console.error("Error booking appointment:", error);
    res.status(500).send("Error booking appointment");
  }
}

module.exports = BookAppointment