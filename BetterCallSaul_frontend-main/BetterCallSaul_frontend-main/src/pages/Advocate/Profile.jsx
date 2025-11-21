import Header from "@/components/Header"
import Footer from "@/components/Footer"
import { useState } from "react"
import DummyProfile from '../../assets/dummyProfile.png'
import { useSelector } from "react-redux"
import Payment from "@/components/Payment"
import AboutMe from "@/components/AboutMe"
import Review from "@/components/Review"
import Refer from "@/components/Refer"
import { persistStore } from "redux-persist";
import Appointment from "@/components/Appointment"
import { useDispatch } from "react-redux";
import { SetCustomerAppointment } from '@/Store/Appointment/Customer'
import { SetAdvocateAppointment } from "@/Store/Appointment/Advocate";
import { SetAdvocatePayment } from "@/Store/Payment/Advocate";
import { SetCustomerPayment } from "@/Store/Payment/Customer";
import { useEffect } from "react"
import EditProfileAdvocate from "./EditProfileAdvocate"
import 'react-toastify/dist/ReactToastify.css'; 
import { FetchAppAndPayData } from "@/Helper/Advocate/GetAppointmentAndPaymentData"
import store from "@/Store/store"
const Profile = () => {
  const dispatch=useDispatch()
  const persistor = persistStore(store);
  const role=useSelector((state)=>state.auth.role)
  const image = useSelector((state) => state.auth.image)
  const email = useSelector((state) => state.auth.email)
  const [ChooseOption, SetChooseOption] = useState('Appointment')
  const [Refresh,SetRefresh]=useState(false)
  const [loading, setloading] = useState(false)
  // fetching appointment and payment data 
  useEffect(() => {
   const FetchAppAndPayData = async()=> {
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
    FetchAppAndPayData()

  }, [email, role, dispatch,Refresh]);
  const HandelAppointment = () => {
    SetChooseOption('Appointment')
  }
  const HandelPayment = () => {
    SetChooseOption('Payment')
  }
  const HandelReview = () => {
    SetChooseOption('Review')
  }
  const HandelRefer = () => {
    SetChooseOption('Refer')
  }
  const HandelAboutMe = () => {
    SetChooseOption('AboutMe')
  }

  const ClassButton = `p-[5px] rounded-t-xl`
  return (
    <div className="bg-[seashell] min-h-[100vh]">
      <button className="absolute top-[70px] right-[10px] md:top-[200px] md:right-[20px] text-[20px]  m-[10px] py-[3px] px-[15px] rounded-full bg-[#39868d] text-white " onClick={() => {
        persistor.purge();
        window.location.href = '/'
      }}>
        log out
      </button>
      <Header />
      <div>
        <div className="flex ml-auto  mt-[100px] items-center gap-[10px] bg-transparent">
          <div>
            <img className=" ml-[50px] sm:ml-[70px] md:ml-[100px] lg:ml-[140px] h-[45px] w-[45px] sm:h-[50px] sm:w-[50px] md:h-[80px] md:w-[80px] aspect-square lg:h-[120px] lg:w-[120px] rounded-[100%] object-cover" src={image ? image : DummyProfile} alt="" />
            <EditProfileAdvocate/>
          </div>
          <div>
            <strong className="h-fit font-serif text-[#39868d]  text-[13px] sm:text-[20px] lg:text-[30px]">{email ? email : 'krishnasaini27169@gmail.com'}</strong>
          </div>
        </div>
        <div className="w-full mt-[5px] overflow-x-scroll ml-[15px]  md:flex items-center justify-center scrollbar-thin scrollbar-thumb-[#39868d] scrollbar-track-[seashell]">
          <div className=" flex flex-row justify-between min-w-[600px] w-[55%]">
            <div>
              <button onClick={HandelAppointment} className={ClassButton}>
                Appointments
              </button>
              {ChooseOption === 'Appointment' && (
                <div className={`bg-[#39868d] h-[2px] ${ChooseOption === 'Appointment' ? 'animate-widthExpand' : ''}`}></div>

              )}
            </div>
            <div>
              <button onClick={HandelPayment} className={ClassButton}>
                Payments
              </button>
              {ChooseOption === 'Payment' && (
                <div className={`bg-[#39868d] h-[2px] ${ChooseOption === 'Payment' ? 'animate-widthExpand' : ''}`}></div>

              )}
            </div>
            <div>
              <button onClick={HandelReview} className={ClassButton}>
                Review
              </button>
              {ChooseOption === 'Review' && (
                <div className={`bg-[#39868d] h-[2px] ${ChooseOption === 'Review' ? 'animate-widthExpand' : ''}`}></div>

              )}
            </div>
            <div>
              <button onClick={HandelAboutMe} className={ClassButton}>
                About Me
              </button>
              {ChooseOption === 'AboutMe' && (
                <div className={`bg-[#39868d] h-[2px] ${ChooseOption === 'AboutMe' ? 'animate-widthExpand' : ''}`}></div>

              )}
            </div>
            <div>
              <button onClick={HandelRefer} className={ClassButton}>
                Refer a Friend
              </button>
              {ChooseOption === 'Refer' && (
                <div className={`bg-[#39868d] h-[2px] ${ChooseOption === 'Refer' ? 'animate-widthExpand' : ''}`}></div>

              )}
            </div>

          </div>
        </div>
      </div>
      <div className="w-full flex items-center justify-center ">
        <div className={ChooseOption != 'Refer' ? "w-[95%] md:w-[80%] rounded-3xl" : "rounded-3xl w-[100%] h-[100%]"}>
          {
            ChooseOption == 'Appointment' && <Appointment loading={loading} Refresh={Refresh} SetRefresh={SetRefresh}/>
          }
          {
            ChooseOption == 'Payment' && <Payment />
          }
          {
            ChooseOption == 'Review' && <Review/>
          }
          {
            ChooseOption == 'AboutMe' && <AboutMe />
          }
          {
            ChooseOption == 'Refer' && <Refer />
          }
        </div>
      </div>
      <Footer/>
      
    </div>
  )
}

export default Profile