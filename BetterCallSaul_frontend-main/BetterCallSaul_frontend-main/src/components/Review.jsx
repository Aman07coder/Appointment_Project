import { useState,useEffect } from "react"
import { useSelector } from "react-redux"
import ReviewCard from "./ReviewCard"
import {fetchReviews} from '../Helper/Advocate/FetchReviews'
const Review = () => {
  const [reviews, setReviews] = useState([])
  const [NumberofReviews,SetNumberofReviews]=useState(3)
  const email= useSelector(state => state.auth.email)
  // fetching reviews from the database
  useEffect(() => {
    fetchReviews(setReviews,email)
  }, [email]);
  
  return (
    <div className="flex justify-center  items-center mt-7"> 
      <div className="w-[85%] max-h-[80vh] overflow-y-scroll space-y-5 p-4 rounded-lg scrollbar-thin scrollbar-thumb-[#f9e9de] scrollbar-track-[seashell]">{
        reviews.map((review,index) => (
          NumberofReviews>index&&
          <ReviewCard
            key={review.email}
            name={review.Name}
            image={review.image}
            message={review.message}
            rating={review.rating}
            email={review.email}
          />
        ))}
        <div className={`${NumberofReviews<reviews.length?"flex":"hidden"} w-[100%] items-center justify-center`}>
          <button onClick={()=>SetNumberofReviews(NumberofReviews+3)} className="bg-[#39868d] text-white p-2 rounded-lg ">Load More</button>
        </div>
      </div>
    </div>
  )
}

export default Review