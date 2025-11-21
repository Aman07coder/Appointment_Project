import { useState } from "react";
import { Link } from "react-router-dom";
import logo from '../../assets/register_logo.png';
import { RegisteringUser } from "@/Helper/Common/RegisterUser";
import loadinggif from "../../assets/loading.gif"
import { useNavigate } from "react-router-dom";
import dotsgif from '../../assets/blackdots.gif'
const Register = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "", role: "Customer" });
  const [loading,setloading]=useState(false)
  const handleChange = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
  };

  // Registering User 
  const handleSave = async () => {
    RegisteringUser(form, setForm,setloading,navigate)
  };

  const handleKeyPress = async (event) => {
    if (event.key === 'Enter') {
      event.preventDefault();  // Prevent the default form submission
      await handleSave();  // Call handleSave function
    }
  };

  return (
    <>
      <div className="bg-[seashell] w-screen h-screen relative overflow-hidden">
        <div className="relative shadow-lg shadow-black w-[70vw] h-[80vh] sm:h-[60vh] bg-white rounded-[26px] top-[10vh] sm:top-[20vh] left-[15vw] overflow-hidden">
          <div className="absolute flex flex-col justify-center w-[100%] sm:w-[50%] h-[90%] top-[2%] left-[0]">
            <div className='sm:hidden absolute top-[10px] right-[10px] m-[5px] xl:ml-[40px] lg:ml-[30px] md:ml-[25px] sm:ml-[20px] ml-[15px]'>
              <Link to="/" >
                <img src={logo} className='h-[35px] mr-[8px] w-[90px]' alt="" />
              </Link>
            </div>
            <strong className="ml-[17px] text-[40px] sm:text-[45px] md:text-[50px] lg:text-[55px] xl:text-[66px] bg-gradient-to-r from-[#b66f3d] to-[#fafcf7] bg-clip-text text-transparent mb-6">
              Register
            </strong>

            <form onKeyDown={handleKeyPress}>
              <input
                name="name"
                onChange={handleChange}
                value={form.name}
                type="text"
                placeholder="Username"
                className="w-[80%] border-b-[2px] border-black outline-none mb-5 mx-5"
              />
              <input
                name="email"
                onChange={handleChange}
                value={form.email}
                type="email"
                placeholder="Email"
                className="w-[80%] border-b-[2px] border-black outline-none mb-5 mx-5"
              />
              <input
                name="password"
                onChange={handleChange}
                value={form.password}
                type="password"
                autoComplete="password"
                placeholder="Password"
                className="w-[80%] border-b-[2px] border-black outline-none mb-5 mx-5"
              />
               </form>
              <div className=" rounded-lg w-full ml-[17px] mx-auto md:flex items-center gap-1">
              <h2 className="font-semibold text-gray-700 ">Select Your Role:</h2>
              <div className="flex items-center space-x-1">
                <div className="flex items-center gap-2">
                  <button 
                  className={`border-black border px-[4px] py-[3px] rounded-full ${form.role === "Customer" ? "bg-black text-white" : "bg-white text-black"} transition-all ease-linear duration-300`}
                    onClick={() => setForm({ ...form, role: "Customer" })}
                  >
                    Customer
                  </button>
                  <button
                    className={`border-black border px-[4px] py-[3px] rounded-full ${form.role === "Advocate" ? "bg-black text-white" : "bg-white text-black"} transition-all ease-linear duration-300`}
                    onClick={() => setForm({ ...form, role: "Advocate" })}
                  >
                    Advocate
                  </button>
                </div>
              </div>
            </div>

              <button onClick={handleSave} className={`${loading?"cursor-not-allowed":"cursor-pointer"}  w-[80%] cursor-not-allowed flex items-center justify-center mt-[5px] ml-[10px] py-[2px] px-[10vw] md:px-[24px]  text-[1.5rem] font-bold bg-[antiquewhite] rounded-[18px] hover:brightness-90`}>
                             {
                              loading?<div className=" flex items-center justify-center gap-1">
                                <img src={loadinggif} alt="loading" className="h-[20px]" />
                                <div>loading</div>
                                <img src={dotsgif} alt="dots" className="h-[20px]" />
                              </div>:
                              <div>Register</div>
                             }
                            </button>
           

            <p className="mt-3 mx-5">
              Already have an account? <Link to="/login" className="text-blue-600 underline cursor-pointer">Log In</Link>
            </p>
          </div>

          <div className="absolute sm:right-[0px] sm:flex hidden flex-col items-center justify-center right-0 w-[50%] h-[100%]">
            <div className="absolute [@media(min-width:500px)]:left-[30px] left-0 bg-gradient-to-b from-[#b66f3d] to-[#e28c4f] bg-clip-border w-[2px] h-[80%]"></div>
            <div className='absolute top-[10px] right-[10px] m-[5px] xl:ml-[40px] lg:ml-[30px] md:ml-[25px] sm:ml-[20px] ml-[15px]'>
              <Link to="/" >
                <img src={logo} className='h-[35px] mr-[8px] w-[90px]' alt="" />
              </Link>
            </div>
            <div className="w-[100%] flex flex-col items-center ">
              <strong className="text-[10px] sm:text-[20px] md:text-[26px] lg:text-[36px] xl:text-[46px] bg-gradient-to-r from-[#b66f3d] to-[#e28c4f] bg-clip-text text-transparent">
                Welcome To
              </strong>
              <strong className="text-[10px] sm:text-[20px] md:text-[26px] lg:text-[40px] xl:text-[46px] bg-gradient-to-r from-[#b66f3d] to-[#f38435] bg-clip-text text-transparent">
                BetterCallSoul
              </strong>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Register;
