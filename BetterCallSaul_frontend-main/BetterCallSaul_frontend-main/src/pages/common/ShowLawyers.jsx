import { useLocation } from "react-router-dom"
import { useState, useEffect } from "react"
import Header from "@/components/Header"
import LawyerCard from "@/components/LawyerCard";
import Welcome from "@/components/Welcome";
import Footer from "@/components/Footer";
import underlindimage from "../../assets/underimage.png"
import { fetchLawyer } from "@/Helper/Customer/FetchLawyer";
const ShowLawyers = () => {
  const [show, setShow] = useState(6);
  const [LawyerArray, setLawyerArray] = useState([]);
  const [Sortby, setSortBy] = useState('None')
  const location = useLocation();
  useEffect(()=>{
    window.scrollTo(0, 0);
    setShow(6)
  },[location.pathname])
  const Showmore = () => {
    setShow( show+6);
  };
  const Showless = ()=>{
    setShow( show-6);
  }
  const handleChange = (event) => {
    setSortBy(event.target.value)
  }
  useEffect(() => {
    if (LawyerArray.length > 0) {
      const sorted_array = [...LawyerArray]; 
      if (Sortby === 'Experience') {
       sorted_array.sort((a, b) => b.experience - a.experience);
        
      } else if (Sortby === 'Rating') {
        sorted_array.sort((a, b) => b.rating - a.rating);
      }
      setLawyerArray(sorted_array); // Set the sorted array
    }
  }, [Sortby]); 
  useEffect(() => {
    fetchLawyer(setLawyerArray,location);
  }, [location]);

  return (
    < >
      <div className="bg-[seashell]">


        <Header />
        <Welcome />
        <div className="w-[100vw]  pt-[40px] bg-[seashell]">
          <div className="w-full flex flex-col items-center justify-center">
            <strong className="w-fit text-[#39868d] text-center font-serif text-[30px] md:text-[40px] lg:text-[45px]">{location.pathname.split('/')[1].replace('%20', " ").replace('%20', " ")}</strong>
            <div>
              <img src={underlindimage} className="w-[350px]" alt="" />
            </div>
          </div>
          <div className="flex h-fit justify-between">
            <form>
              <select className=" bg-[seashell] rounded-xl border pt-[4px] pb-[4px] border-black text-[1.1rem] relative left-[20px]" id="role" name="role" value={Sortby} onChange={handleChange}>
                <option value="None">Sort By</option>
                <option value="Experience">Experience</option>
                <option value="Rating">Rating</option>
              </select>
            </form>
           </div>
          <div className="w-[95vw] relative left-[2.5vw] bg-[seashell] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:gap-y-[4rem]  gap-8 p-6">
            {LawyerArray.map((headercontent, index) => {
              if (index < show) {
                return (
                  <div className="flex items-center justify-center" key={index}>
                    <LawyerCard
                      image={headercontent.image}
                      experience={headercontent.experience}
                      numberOfCases={headercontent.numberOfCases}
                      rating={headercontent.rating}
                      email={headercontent.email}
                      description={headercontent.description}
                      id={headercontent._id}
                      name={headercontent.name}
                    />
                  </div>
                );
              }
              return null;
            })}
          </div>
        </div>
        <div className="w-full flex justify-between items-center">
        <button
              onClick={Showless}
              className={` ${show<=6?``:`p-[10px] border border-black`} relative left-[40px] top-[20px] rounded-full hover:bg-black hover:text-white`}
            >
              {show>6?<div>show Less</div>:<></>}
            </button>
        <button
              onClick={Showmore}
              className={`${(show <=LawyerArray.length-1 && LawyerArray.length>6)?`p-[10px]  border border-black`:''} relative right-[40px] top-[20px] rounded-full hover:bg-black hover:text-white `}
            >
              {(show <=LawyerArray.length-1 && LawyerArray.length>6)? (<div>Show more</div>) : <div></div>}
            </button>
            </div>
        <Footer />
      </div>
    </>
  );
};

export default ShowLawyers;
