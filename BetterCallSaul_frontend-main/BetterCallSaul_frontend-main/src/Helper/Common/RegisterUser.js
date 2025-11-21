import { toast } from "react-toastify";
export const RegisteringUser = async (form, setForm, setloading, navigate) => {
  if (form.name.length > 3 && form.password.length > 3 && form.email.includes('.com') && form.role !== "") {
    try {
      setloading(true);
      const response = await fetch('https://bettercallsaul-backend-2.onrender.com/api/save-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      if (response.ok) {
        setForm({ name: "", email: "", password: "", role: "Customer" });
        setloading(false);
        toast.success("You have successfully signed up");
        setTimeout(() => navigate("/login"), 2000); 
      }

    } catch (err) {
      setloading(false);
      toast.error("Error saving Info");
      console.log(err);
    }
  } else {
    toast.info("Please fill all fields correctly.");
  }
};
