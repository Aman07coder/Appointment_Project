import { toast } from "react-toastify";
import { validate } from "./Validate";
export const SubmitProfileData=async(SetSubmitting,form,SetError,toggle)=>{
    if (validate(form,SetError)) {
        try {
            SetSubmitting(true)
            const response = await fetch('https://bettercallsaul-backend-2.onrender.com/api/edit-profile-customer',
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify(form),
                }
            )
            if (response.ok) {
                toast.success("data updated succesfully")
                toggle()
            }
        }
        catch (err) {
            toast.error("error submitting details")
            console.log( err)
        }
        finally{
            SetSubmitting(false)
        }
    }
}