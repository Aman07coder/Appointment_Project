const Advocate = require("../Advocate/Schema.js");
const Customer = require("../Customer/Schema.js");

const CancelAppointment = async (req, res) => {
  try {
    const { CustomerEmail, AdvocateEmail, Day, Time } = req.body;
    // Validate required fields
    if (!CustomerEmail || !AdvocateEmail || !Day || !Time) {
      return res.status(400).send("Error: Missing required fields for appointment cancellation");
    }
   
    // Parse the Day and Time
    const advocate = await Advocate.findOne({ email: AdvocateEmail });
    
    if (!advocate) {
      return res.status(404).send("Error: Advocate not found");
    }
    // Find the customer's day entry
    const advocateDayEntry = advocate.appointments.find(appointment =>
      appointment.day.toISOString() === Day
    );
    if (!advocateDayEntry) {
      return res.status(404).send("Error: No appointments found for the specified day");
    }

    // Find and remove the slot
    const slotIndex = advocateDayEntry.slots.findIndex(slot => slot.time === Time);
    if (slotIndex === -1) {
      return res.status(404).send("Error: No appointment found for the specified time");
    }
    advocateDayEntry.slots.splice(slotIndex, 1); // Remove the slot
    if (advocateDayEntry.slots.length === 0) {
      // Remove the day entry if no slots are left
      advocate.appointments = advocate.appointments.filter(
        appointment => appointment.day.toISOString() !== Day
      );
    }

    await advocate.save();

    // Repeat similar logic for the customer
    const customer = await Customer.findOne({ email: CustomerEmail });
    if (!customer) {
      return res.status(404).send("Error: Customer not found");
    }

    const customerDayEntry = customer.appointments.find(appointment =>
      appointment.day.toISOString() === Day
    );
    if (!customerDayEntry) {
      return res.status(404).send("Error: No appointments found for the specified day");
    }

    const customerSlotIndex = customerDayEntry.slots.findIndex(slot => slot.time === Time);
    if (customerSlotIndex === -1) {
      return res.status(404).send("Error: No appointment found for the specified time");
    }
    customerDayEntry.slots.splice(customerSlotIndex, 1);
    if (customerDayEntry.slots.length === 0) {
      customer.appointments = customer.appointments.filter(
        appointment => appointment.day.toISOString() !== Day
      );
    }

    await customer.save();
    console.log("hello")
    res.status(200).send({text:"Appointment canceled successfully",ok:true});
  } catch (error) {
    console.error("Error canceling appointment:", error);
    res.status(500).send("Error canceling appointment");
  }
};

module.exports = CancelAppointment;
