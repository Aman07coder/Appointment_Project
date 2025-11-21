import { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";
import stargif from "../assets/StarGif.gif";
import emptyStar from "../assets/EmptyStar.png";
import ExpertiseDoughnutChart from "../components/Chart.jsx";
import AddressImage from '../assets/Address.avif'
const AboutMe = () => {
  const email = useSelector((state) => state.auth.email);
  const [PersonalDetail, setDetail] = useState(null);
  //  Fetches the details of a personal advocate based on the provided email.
  useEffect(() => {
    async function fetchData() {
      try {
        const response = await fetch(
          `https://bettercallsaul-backend-2.onrender.com/api/personal-advocate-detail?email=${email}`
        );
        if (!response.ok) {
          throw new Error("Failed to fetch data");
        }
        const data = await response.json();
        setDetail(data[0]);
      } catch (err) {
        console.error(err);
        toast.error("Failed to load data. Please try again later.");
      }
    }

    if (email) {
      fetchData();
    }
  }, [email]);
  if (!PersonalDetail) {
    return (
      <div className="w-full flex items-center justify-center bg-[seashell] rounded-3xl p-[30px]">
        <p className="text-center text-gray-500">Loading...</p>
      </div>
    );
  }

  return (
    <div className="w-full mt-7 md:mt-0 flex-col flex items-center justify-center bg-[black] rounded-[100px] shadow-2xl shadow-black p-[30px]">
      <div className="flex w-[100%] flex-col sm:flex-row gap-[20px] items-center justify-center rounded-[40px] p-[30px]">
        <div className="bg-black items-center p-[20px] border border-gray-400 text-[#6af3ff] text-pretty sm:w-[50%] flex flex-col hover:scale-105 transition-transform duration-300 ease-in-out  justify-center rounded-[40px]">
          <img
            src={PersonalDetail.image}
            alt="Personal Advocate"
            className="rounded-full object-cover w-[150px] h-[150px]"
          />
          <h2 className="text-3xl font-bold mt-[20px]">
            {PersonalDetail.name}
          </h2>
          <div className="flex items-center gap-3 mb-[30px]">
            {[...Array(5)].map((star, index) => (
              <img
                key={index}
                src={index < PersonalDetail.rating ? stargif : emptyStar}
                alt="star"
                className="w-6 h-6"
              />
            ))}
          </div>
          <div className="h-[40px] overflow-y-scroll scrollbar-thin scrollbar-thumb-[black] scrollbar-track-[black]">
            <p className="font-sans text-pretty ml-1 text-[1.1rem] xl:text-[1.3rem] 2xl:text-[1.5rem]">
              {PersonalDetail.description}
            </p>
          </div>
        </div>
        <div className="bg-black p-[20px] w-[100%] md:w-[40%] md:translate-y-12 border border-gray-500 text-[#6af3ff] text-pretty h-[110%] flex flex-col justify-center rounded-[40px] shadow-lg hover:scale-105 transition-transform duration-300 ease-in-out">
          {PersonalDetail.expertise && (
            <ExpertiseDoughnutChart expertise={PersonalDetail.expertise} />
          )}
        </div>
      </div>
      <div className="flex w-[100%] flex-col sm:flex-row gap-[20px] items-center justify-center rounded-[40px] p-[30px]">
        <div
          style={{ backgroundImage: `url(${AddressImage})` }}
          className="p-[20px] hover:scale-105 transition-transform duration-300 ease-in-out sm:translate-y-[-30px] border border-gray-400 text-[#2ffff8] backdrop-blur-sm text-pretty sm:w-[50%] flex flex-col  justify-center rounded-[40px]"
        >
          <img src={AddressImage} alt="" />
          <h2 className="text-2xl font-bold mt-[20px]">
            {PersonalDetail.WorkAddress}
          </h2>
        </div>
        <div className="bg-black  p-[20px] border border-gray-500 text-[#6af3ff] text-pretty sm:w-[50%] flex flex-col justify-center rounded-[40px] shadow-lg hover:scale-105 transition-transform duration-300 ease-in-out">
          <strong className="uppercase text-[20px] lg:text-[35px] xl:text-[46px] bg-gradient-to-r from-[#6af3ff] to-[#00f895] bg-clip-text text-transparent ">
            Education
          </strong>
          <div className=" ml-7">
            <span className="text-[24px]  text-[#2ffff8]">
              {PersonalDetail.Education.Degree} from {PersonalDetail.Education.University} in {PersonalDetail.Education.YearOfGraduation}.
            </span>
          </div>
          <strong className=" uppercase text-[20px] lg:text-[35px] xl:text-[46px] bg-gradient-to-r from-[#6af3ff] to-[#00f895] bg-clip-text text-transparent ">
            experience
          </strong>
          <div className=" ml-7">
            <span className="text-[24px]  text-[#2ffff8]">
              {PersonalDetail.experience} Years
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutMe;
