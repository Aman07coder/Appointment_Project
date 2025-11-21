import { toast } from "react-toastify"
export const AuthenticateUser=async(form,dispatch,setUser,setloading)=>{
    try {
      if(form.name==""){
        toast.info('Name cannot be empty')
        return
      }
      if(form.email==""){
        toast.info('Gmail Cannot be Empty')
        return
      }
      if(form.password==""){
        toast.info('password cannot be empty')
        return
      }
      setloading(true)
      const checkAuth = await fetch('https://bettercallsaul-backend-2.onrender.com/api/validate-login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(form),
      });
      const response = await checkAuth.json();
      if (response.success) {
        dispatch(setUser({ user: response.user.name, role: response.user.role, image: response.user.image, _id: response.user._id, email: response.user.email }));
      } else {
        setloading(false)
        toast.info('Either the Gmail or the Password is wrong')
      }
    } catch (err) {
      toast.info('Either the Gmail or the Password is wrong')
      console.log(err);
    }
  }