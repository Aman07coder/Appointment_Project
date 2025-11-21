import { toast } from "react-toastify"
export const fetchReviews = async(setReviews,email) => {
      try {
        const response = await fetch('https://bettercallsaul-backend-2.onrender.com/api/get-review', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({ email })
        })
        // if the response is ok then set the reviews
        if (response.ok) {
          const data = await response.json()
          setReviews(data)
        }
      } catch (error) {
        toast.error('Failed to get reviews')
        console.log(error)
      }
    }