import { Link } from "react-router-dom";
import { useState, useEffect, useRef } from "react";
import { useSelector } from "react-redux";
import gmail from '../assets/icons8-gmail-100.png'
import Appointment from "../assets/icons8-appointment-100 (1).png";
import reviewgif from '../assets/icons8-review-100.png'
import emptystar from '../assets/EmptyStar.png'
import completestargif from '../assets/StarGif.gif'
import crossGif from '../assets/CrossGif.gif'
import dotsgif from '../assets/blackdots.gif'
import { HandleSubmitReview } from "@/Helper/Customer/SubmitReview";
const LawyerCard = (params) => {
  const image = useSelector((state) => state.auth.image)
  const email = useSelector((state) => state.auth.email)
  const name = useSelector((state) => state.auth.user)
  const [IsSubmitting,SetSubmit]=useState(false)
  const [isVisible, setIsVisible] = useState(false);
  const cardRef = useRef(null);
  const [showemail, setemail] = useState(true)
  const [showAppointment, setAppointment] = useState(true)
  const [Review, SetReview] = useState(true)
  const [ShowDetail, SetShowDetail] = useState(false)
  const [NumberOfStar, SetStar] = useState(0)
  const [ReviewText, SetReviewText] = useState('')
  const [OpenReview, SetOpenReview] = useState(false)
  const [Errormessage,setError]=useState('')
  // Classes are declared below
  const ClassMaindiv = `transition-all xl:scale-110 duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-20"}`
  const ClassOuterDiv = `${ShowDetail ? 'h-[400px]' : 'h-[280px]'} transition-all duration-500 shadow-xl  relative shadow-[#322c28] w-[300px] rounded-3xl flex flex-col gap-[10px] bg-black`
  const PersonalClass = `${ShowDetail ? 'translate-y-[30px]  w-[75%]' : 'w-[100%]'} absolute top-[130px]  flex flex-col items-center gap-[3px] transition-all duration-1000`
  const ImageClass = ` ${ShowDetail ? 'w-[120px] h-[120px] rounded-[100%] translate-x-[-20px] translate-y-[133px]' : 'w-[200px] translate-x-0 translate-y-0 h-[220px] rounded-[15%]'} shadow-current  object-cover object-center  transition-all duration-1000`
  const NameClass = "text-[#5ddfeb] w-fit font-bold font-sans text-pretty text-[1.4rem]"
  const ImageContainerClass = `transition-all duration-1000 ${ShowDetail ? 'h-[95px]' : ' h-0 '}  rounded-3xl absolute w-full  bg-[#f5dfd0]`
  const GmailClass = `${ShowDetail ? 'opacity-100  translate-y-[-3px] ' : 'opacity-0'} text-[#5ddfeb]  w-fit font-extralight font-sans text-pretty text-[0.8rem] transition-all duration-1000 `
  const CarrerClass = `${ShowDetail ? "translate-y-[70px] opacity-100" : "opacity-0"} absolute top-[220px] w-[100%] gap-3 text-[#5ddfeb] ml-[25px] text-[1rem] flex items-center transition-all duration-1000`
  const ButtonClass = `transition-all  duration-500 cursor-pointer border-[#5ddfeb] rounded-[12px] px-[2px] py-[1px]  flex items-start justify-start overflow-hidden `
  const ButtonContainerClass = `${ShowDetail ? "translate-y-[20px]" : ""} absolute bottom-[40px] w-[80%] gap-3 left-[10%] text-[#5ddfeb] text-[1.2rem] flex items-center justify-center transition-all duration-1000`
  const QuoteClass = `${ShowDetail ? "translate-y-[10px] opacity-100" : "opacity-0"} absolute top-[220px] w-[90%]  left-[9%] text-[#8cbfc3] text-[1rem]  transition-all duration-1000`
  const toggleReview = () => {
    setError('')
    SetStar(0)
    SetReviewText('')
    SetReview(!Review)
  }
  const ToggleShowReview = () => {
    SetOpenReview(!OpenReview)
  }
  // Function to handle the submission of the review

const SubmitReview = async () => {
     await HandleSubmitReview(ReviewText,params,email,name,image,NumberOfStar,setError,SetOpenReview,SetReviewText,SetStar,SetSubmit)
};
// Intersection Observer to trigger animation when the card is visible
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => {
      if (cardRef.current) {
        observer.unobserve(cardRef.current);
      }
    };
  }, []);
  return (
    <>
    <div
      ref={cardRef}
      className={ClassMaindiv}
    >
      <div className={`h-[430px] flex justify-end items-end`}>
        <div className={ClassOuterDiv}
          onMouseEnter={()=>{
            SetShowDetail(true)
          }}
          onMouseLeave={()=>{
            SetShowDetail(false)
          }
          }
        >
          <div className={ImageContainerClass}></div>
          <div className='absolute top-[-100px] left-[50px]'
          >
            <img className={ImageClass}
              src={params.image}
            />
          </div>
          <div className={PersonalClass}>
            <strong className={NameClass}>
              {params.name}
            </strong>
            <strong className={GmailClass}>
              {params.email}
            </strong>
          </div>
          <div className={QuoteClass}>
            <div>Dedicated to protecting your rights with integrity</div>
          </div>
          <div className={CarrerClass}
          >
            <span>
              Experience:{params.experience} years
            </span>
            <span>
              Rating:{params.rating}/5
            </span>
          </div>
          <div className={ButtonContainerClass}>
            <Link
              to={`/User/Appointment/${params.id}`}
            >
              <div
                className={`${ButtonClass} ${showAppointment ? 'w-[30px]' : 'w-[144px] border-[1.2px]'} `}
                onMouseEnter={()=>{
                  setAppointment(false)
                }}
                onMouseLeave={()=>{
                  setAppointment(true)
                }}
              >
                <img src={Appointment} className="w-[25px] mr-[5px]" alt="Appointment" /><span>Appointment</span>
              </div>
            </Link>
            <a href={`mailto:${params.email}?subject=Feedback&body=Hi%20Team,%0A%0AI%20wanted%20to%20share%20the%20following%20feedback...`}>
              <div
                className={`${ButtonClass} ${showemail ? 'w-[30px]' : 'w-[76px] border-[1.2px]'}`}
                onMouseEnter={()=>{
                  setemail(false)
                }}
                onMouseLeave={()=>{
                  setemail(true)
                }}
              >
                <img src={gmail} className="w-[25px] mr-[5px]" alt="Mail" /><span>Mail</span>
              </div>
            </a>
            <div
              role="button"
              className={`${ButtonClass} ${Review ? 'w-[30px]' : 'w-[98px] border-[1.2px]'}`}
              onMouseEnter={toggleReview}
              onMouseLeave={toggleReview}
              onClick={ToggleShowReview}
            >
              <img src={reviewgif} className="w-[25px] mr-[5px]" alt="Review" /><span>Review</span>
            </div>
          </div>
        </div>
        <div
          onMouseLeave={() => {
            SetOpenReview(false)
          }}
          className={`${OpenReview ? 'flex opacity-100 h-[100%]' : " flex opacity-0 h-0 translate-y-3"} transition-all duration-1000 z-50 absolute w-[100%] rounded-2xl bottom-0 bg-black  flex-col items-center text-[#5ddfeb]`}>
          <button
            className="w-[100%] flex justify-end"
            onClick={ToggleShowReview}
          >
            <img src={crossGif} alt="" className="bg-[#5ddfeb] w-[25px] mt-[5px] mr-[5px] rounded-3xl" />
          </button>
          <strong className="mt-[10px] font-semibold text-balance text-xl">How is your Exprience with </strong>
          <strong className={NameClass}>{params.name}</strong>
          <div className="mt-4 text-sm font-[100]">
            Your Overall rating
          </div>
          <div>
            {[1, 2, 3, 4, 5].map((star) => (
              <button key={star} name={star} onClick={() => {
                if (star === NumberOfStar) SetStar(star - 1)
                else SetStar(star)
              }}>
                <img
                  src={NumberOfStar >= star ? completestargif : emptystar}
                  className="w-[25px] mr-[5px] rounded-3xl"
                  alt={`${star} star`}
                />
              </button>
            ))}
          </div>
          <div className="flex w-[80%] items-start mt-[25px]">
            <strong className='mt-3 text-sm font-[100]'>Add detailed review</strong>
          </div>
          <div>
            <textarea
              placeholder="Write your review here..."
              className="w-[120%] scrollbar-thumb-[#5ddfeb] relative right-[10%] top-[5px] h-22 p-4 border border-gray-500 rounded-md focus:outline-none bg-[#1d1c1c] focus:ring-2 focus:ring-[#5ddfeb] focus:border-[#5ddfeb] resize-none shadow-md scrollbar-track-[#1d1c1c] scrollbar-thin "
              value={ReviewText}
              onChange={(e) => {
                SetReviewText(e.target.value)
              }}
            ></textarea>
            <div className="text-red-500 font-light text-[0.8rem] mt-1">{Errormessage}</div>
          </div>
          <button
            onClick={SubmitReview}
            className={`${IsSubmitting?`cursor-not-allowed`:`cursor-pointer`} text-xl font-semibold text-pretty py-1 mt-[20px] w-[80%] rounded-full text-black bg-[#5ddfeb]`}>
            {
              IsSubmitting?<div className="flex items-center justify-center">
                <div>Submitting</div>
                <div><img src={dotsgif} alt="" className="h-[20px]" /></div>
              </div>:
              <div>
              Submit Feedback
              </div>
            }
          </button>
        </div>

      </div> 
    </div>
    </>
  );
};

export default LawyerCard;
