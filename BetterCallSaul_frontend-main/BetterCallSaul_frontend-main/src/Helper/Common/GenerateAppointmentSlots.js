export const generateAppointmentSlots = (setAdvocateSlots) => {
  const slots = [];
  const today = new Date();
  const currentHour = today.getHours();

  for (let i = 0; i < 7; i++) {
    const currentDay = new Date(today);
    currentDay.setDate(today.getDate() + i);

    // Skip generating slots for today if time is past 10 PM
    if (i === 0 && currentHour >= 22) {
      continue;
    }

    // Set the starting time for slots
    currentDay.setHours(i === 0 ? Math.max(today.getHours() + 1, 10) : 10, 0, 0, 0);

    const endOfDay = new Date(currentDay);
    endOfDay.setHours(21, 0, 0, 0);

    const timeslots = [];
    while (currentDay < endOfDay) {
      timeslots.push({
        datetime: new Date(currentDay),
        time: currentDay.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      });
      currentDay.setMinutes(currentDay.getMinutes() + 30);
    }

    if (timeslots.length) {
      slots.push(timeslots);
    }
  }

  setAdvocateSlots(slots);
};
