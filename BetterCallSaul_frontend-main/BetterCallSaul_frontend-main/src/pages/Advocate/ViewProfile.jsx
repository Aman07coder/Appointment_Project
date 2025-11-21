import { useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import Header from "@/components/Header";
import aboutgif from "../../assets/Detail.gif";
import { useSelector } from "react-redux";
import Footer from "@/components/Footer";
import {  toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { fetchAdvocateDetails } from "@/Helper/Advocate/FetchAdvocateDetailId";
import { fetchBookedSlots } from "@/Helper/Advocate/FetchBookedSlots";
import { handleAppointmentBooking} from "@/Helper/Common/AppointmentBooking";
import { generateAppointmentSlots } from "@/Helper/Common/GenerateAppointmentSlots";
import dotsgif from '../../assets/blackdots.gif'
import DummyImage from '../../assets/dummyProfile.png'
const ViewProfile = () => {
  const [refresh, setRefresh] = useState(false);
  const [isbooking,SetIsBooking]=useState(false);
  const useremail = useSelector((state) => state.auth.email);
  const _id = useSelector((state) => state.auth.id);
  const userimage = useSelector((state) => state.auth.image);
  const username = useSelector((state) => state.auth.user);
  const location = useLocation();
  const id = location.pathname.split("/")[3];
  const [advocateDetails, setAdvocateDetails] = useState(null);
  const [error, setError] = useState(null);
  const [advocateSlots, setAdvocateSlots] = useState([]);
  const [selectedSlotIndex, setSelectedSlotIndex] = useState(0);
  const [selectedSlotTime, setSelectedSlotTime] = useState("");
  const [selectedSlotDay, setSelectedSlotDay] = useState(null);
  const [bookedSlots, setBookedSlots] = useState(null);
  const DayOfWeek = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  useEffect(()=>{
    window.scrollTo(0, 0);
  },[location.pathname])
  // fetching advocate data
  useEffect(() => {
    if (id) {
      // Fetch advocate details and booked slots
      fetchAdvocateDetails(id, setAdvocateDetails, setError);
      fetchBookedSlots(id, setBookedSlots);
    }
  }, [id, refresh]);
  
  useEffect(() => {
    // Generate appointment slots when the component mounts
    generateAppointmentSlots(setAdvocateSlots)
  }, [id]);
  
  // Move the handleAppointmentBooking logic to the button click handler
  const bookAppointment = () => {
    handleAppointmentBooking({
      SetIsBooking,
      selectedSlotDay,
      selectedSlotTime,
      useremail,
      refresh,
      setRefresh,
      advocateDetails,
      username,
      userimage,
      _id,
      id,
    });
  };

  return (
    <div className="bg-[seashell] min-h-[100vh] ">
      <Header />
      <div className="p-4">
        {error ? (
          <p className="text-red-500">{error}</p>
        ) :  (
          <div className="flex flex-col sm:flex-row items-center justify-center gap-[3%]">
            <div>
              <img
                src={advocateDetails?.image || DummyImage}
                alt={`${advocateDetails?.name || "Advocate"}'s profile`}
                className="w-[230px] rounded-2xl object-cover h-[250px] border"
              />
            </div>
            <div className="h-fit flex flex-col ml-[10px] w-[90%] sm:w-[60%]">
              <strong className="text-[#1c7a83] text-[1.5rem] md:text-[1.7rem] lg:text-[2.3rem] xl:text-[2.6rem]">
                Attorney. {advocateDetails?.name || "Name not available"}
              </strong>
              <div className="max-w-[90%] flex scroll scrollbar-thumb-[seashell] gap-2 scrollbar-track-[seashell] scrollbar-thin overflow-x-scroll h-fit">
                  {advocateDetails?.expertise.map((item,index)=>{
                      return <strong className="text-[#155b61] w-fit max-h-[30px] xl:max-h-[35px] mb-2 md:mb-0 px-3 rounded-full py-[0.5px] text-[1.1rem] xl:text-[1.3rem] border-[2px] border-[#7be6f4] bg-[#edfdff]" key={index} >
                      {item}
                     </strong>
                    })  || "Expertise not available"}
               
                
              </div>
              <div className="text-[#1c7a83] font-bold text-[1.2rem] md:text-[1.4rem] lg:text-[1.7rem]">
                  Experience : <strong className="text-[#466c6f] font-semibold relative left-[10px] border-[2px] p-[2px] rounded-full border-[#20838c] text-[0.8rem] xl:text-[1rem]">
                   {advocateDetails?.experience|| 0} year
                  </strong>
                </div>
              <div className="pt-[5px] flex items-center">
                <strong className="text-[#39868d] text-[1.4rem] xl:text-[1.6rem]">About</strong>
                <img className="h-[20px] w-[20px]  xl:w-[25px] xl:h-[25px] ml-1" src={aboutgif} alt="" />
              </div>
              <div className="max-h-[60px]  scroll scrollbar-thumb-[seashell] scrollbar-track-[seashell] scrollbar-thin overflow-y-scroll h-fit">
                <p>{advocateDetails?.description|| "No description available."}</p>
              </div>
              <div>
                <strong className="text-[#39868d] mt-[10px] text-[1.2rem] md:text-[1.4rem]">
                  Appointment Fee : $50
                </strong>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="h-fit ml-[10%] sm:ml-[15%] md:ml-[25%] lg:ml-[30%] pb-[30px]">
        <div>
          <strong className="text-[#39868d] font-bold mt-[10px] md:text-[2.5rem] sm:text-[1.7rem] text-[1.3rem] lg:text-[3rem] xl:text-[4rem]">
            Booking Slots
          </strong>
        </div>

        <div className="flex max-w-[90%] lx:max-w-[100%]  scrollbar-thumb-[seashell] scrollbar-track-[seashell] scrollbar-thin overflow-x-scroll h-fit gap-[30px] font-bold text-[1.2rem] xl:text-[1.4rem]">
          {advocateSlots?.map((daySlots, index) => (
            <div
              key={index}
              className={`rounded-full cursor-pointer py-4 text-center ${selectedSlotDay && selectedSlotIndex === index ? "bg-[#67ccd5]" : "bg-[#f5dbc8]"
                } min-w-[60px]`}
              onClick={() => {
                setSelectedSlotIndex(index);
                setSelectedSlotDay(daySlots[0]?.datetime.toISOString().split("T")[0]);
              }}
            >
              <p>{DayOfWeek[new Date(daySlots[0]?.datetime).getDay()]}</p>
              <p>{daySlots[0]?.datetime.getDate()}</p>
            </div>
          ))}
        </div>

        <div className="flex md:w-[55vw] py-2 rounded-full mt-[30px] sm:w-[95%] gap-x-2 overflow-x-scroll scrollbar-thumb-[seashell] scrollbar-track-[seashell] scrollbar-thin xl:text-[1.3rem]">
          {advocateSlots.length > 0 &&
            advocateSlots[selectedSlotIndex]?.map((item, index) => {
              const isBooked = bookedSlots?.appointments?.some((appointment) => {
                const appointmentDate = new Date(appointment.day);
                const selectedDate = new Date(selectedSlotDay);
                const isSameDay = appointmentDate.toDateString() === selectedDate.toDateString();
                return isSameDay && appointment.slots.some((slot) => slot.time === item.time && slot.booked);
              });

              return (
                <div
                  key={index}
                  className={`text-sm min-w-[60px] cursor-pointer font-light xl:font-normal xl:text-[1.1rem] flex-shrink-0 ${isBooked ? "bg-slate-200 cursor-not-allowed" : item.time === selectedSlotTime ? "bg-[#67ccd5]" : "bg-[#f5dbc8]"} text-[1.2rem] py-1 px-3 rounded-full`}
                  onClick={() => {
                    if (isBooked) {
                      toast.info(`This slot at ${item.time} is already booked.`);
                    } else {
                      setSelectedSlotTime(item.time);
                    }
                  }}
                >
                  {item.time}
                </div>
              );
            })}
        </div>

        <div
          role="button"
          className={`${isbooking?"cursor-not-allowed":"cursor-pointer"} mt-[30px] sm:mt-[10px] w-[100%] relative`}
          onClick={bookAppointment}
        >
          <strong className="bg-[#67ccd5] absolute left-0 rounded-full px-4 py-3">
           {
           isbooking?<div className="flex items-center justify-center">
            <div>Booking</div>
            <div><img src={dotsgif} alt="" className="h-[20px]"/></div>
           </div>:<div>Book Appointment</div>
           }
          </strong>
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default ViewProfile;
