import { Link } from 'react-router-dom'
import logo from '../assets/logo.png'
import { useSelector } from 'react-redux';
import dummyimage from '../assets/dummyProfile.png'
const header = () => {
  const role = useSelector((state) => state.auth.role)
  const profileimage = useSelector((state) => state.auth.image)
  return (
    <div >
      <div className='bg-[#f4dfd1]   w-[100vw] h-[60px] lg:h-[70px] flex items-center justify-between'>
        <div className='bg-[#f4dfd1] m-[5px] xl:ml-[40px] lg:ml-[30px] md:ml-[25px] sm:ml-[20px] ml-[15px]'>
          <Link to="/" >
            <img src={logo} className='md:h-[30px] h-[25px] w-[50px] lg:h-[45px] lg:w-[85px] mr-[8px] md:w-[80px]' alt="" />
          </Link>
        </div>
        <div className='lg:w-[40%] md:w-[50%] sm:w-[60%] w-[65%] flex items-center justify-around md:justify-between h-[100%]'>
          <Link className='hover:underline text-[0.8rem] sm:text-[1rem] md:text-[1.4rem] lg:text-[1.6rem] font-serif font-medium ' to="/about">about</Link>
          <Link className='hover:underline text-[0.8rem] sm:text-[1rem] md:text-[1.4rem] lg:text-[1.6rem] font-serif font-medium ' to="/Resources">Resources</Link>
          <Link className='hover:underline text-[0.8rem] sm:text-[1rem] md:text-[1.4rem] lg:text-[1.6rem] font-serif font-medium ' to="/Talent" >Talent</Link>
          <Link className='hover:underline text-[0.8rem] sm:text-[1rem] md:text-[1.4rem] lg:text-[1.6rem] font-serif font-medium ' to="/Blogs" >Blogs</Link>
        </div>
        <div >
          <Link
            to={`${role == "Advocate" ? `/Advocate/Profile` : `/User/Profile`
              }`}
            className="flex group justify-center text-[0.9rem] items-center border xl:mr-[40px] lg:mr-[30px] md:mr-[25px] sm:mr-[20px] ml-[15px] border-black sm:m-[5px] m-[3px] pt-[1px] pb-[1px] mr-[2px]  p-[2px] pr-[4px] hover:bg-black  md:text-[1.2rem] lg:text-[1.5rem] font-serif font-medium rounded-full hover:text-white"
          >
            <img
              className={`rounded-[100%] lg:h-[30px] lg:w-[30px] m-1 h-[20px] w-[20px] ${!profileimage? "group-hover:invert":""}`}
              src={profileimage ? profileimage : dummyimage}
              alt="profile image"
            />
            Profile
          </Link>
        </div>
      </div>
    </div>
  )
}

export default header