import { toast } from "react-toastify";
export const HandleSubmitReview = async (ReviewText,params,email,name,image,NumberOfStar,setError,SetOpenReview,SetReviewText,SetStar,SetSubmit) => {
  try {
    if (ReviewText === '') {
      setError('Please give your thought on our lawyer')
      return;
    }
    // Data to be sent to the server
    const Data = {
      AdvocateEmail: params.email,
      CustomerEmail: email,
      CustomerName: name,
      CustomerImage: image,
      ReviewText: ReviewText,
      Rating: NumberOfStar,
    };
    SetSubmit(true)
    // Fetch request to the server
    console.log(Data);
    const response = await fetch('https://bettercallsaul-backend-2.onrender.com/api/set-review', {
      method: "POST",
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(Data),
    });
    // If the response is ok then the review is submitted successfully
    if (response.ok) {
      setError('')
      SetOpenReview(false);
      SetReviewText('');
      SetStar(0);
      toast.success("Thank you for submitting your review")
    } else {
      toast.error('Failed to submit review');
    }
    SetSubmit(false)
  } catch (error) {
    console.error("Error:", error);
  }
};