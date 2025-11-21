import { validate } from "@/Helper/Advocate/ValidateProfile";
import { toast } from "react-toastify";

export const submitfunction=async(setupdating,form,SetError,toggle)=>{
    if (validate(form,SetError)) {
      try{
        setupdating(true)
        const response=await fetch('https://bettercallsaul-backend-2.onrender.com/api/edit-profile-advocate',
          {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify(form),
          }
        )
        if(response.ok){
          toast.success("data updated succesfully")
          toggle()
        }
      }
      catch(err){
        toast.error("error submitting details ")
        console.log(err)
      }
      finally{
        setupdating(false)
      }
    }
}