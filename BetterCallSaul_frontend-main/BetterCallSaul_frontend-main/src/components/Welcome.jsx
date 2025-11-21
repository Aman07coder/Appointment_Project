import underlindimage from '../assets/underimage.png'
import { motion } from "framer-motion";
import image1 from '../assets/logo 01.png'
import image2 from '../assets/logo 02.webp'
import image3 from '../assets/logo 03.webp'
import image4 from '../assets/logo 04.webp'
import image5 from '../assets/logo 05.webp'
import image6 from '../assets/logo 06.webp'
import image8 from '../assets/logo 08.webp'
import image9 from '../assets/logo 09.png'


const TopHome = () => {
  const classcontainer = 'w-[100%]  flex items-center justify-center'
  return (
    <div>
      <div className="bg-[#f9ebe1] flex flex-col justify-center items-center h-[80vh]">
        <div className='m-[20px]'>
          <div className={classcontainer}>
            <strong className="font-serif text-[30px] sm:text-[40px] lg:text-[60px]">Top legal talent, </strong>
          </div>
          <div className={classcontainer}>
            <strong className="font-serif text-[30px] sm:text-[40px] lg:text-[60px]">Only on </strong>
          </div>
          <div className={classcontainer}>
            <strong className="h-fit font-serif text-[#39868d]  text-[35px] sm:text-[60px] lg:text-[80px]">BetterCallSoul</strong>
          </div>
          <div className="w-[100%] flex items-center justify-center">
            <img src={underlindimage} className='w-[450px]' alt="" />
          </div>
        </div>
        <div>
          <div className='flex w-[100%] items-center justify-center mt-[50px] lg:text-[1.3rem]'>
            <div className='flex flex-col justify-center items-center'>
              <div className='w-[100%] text-center'>Legal departments of all sizes — from startups to</div>
              <div className='w-[100%] text-center'>Fortune 500s — use Lawtrades’ tech-enabled platform </div>
              <div className='w-[100%] text-center'>to hire world-class flexible legal talent and scaled </div>
              <div className='w-[100%] text-center'>their outside counsel work. </div>
            </div>
          </div>
        </div>
      </div>
      <div
        style={{
          backgroundColor:'#f9ebe1',
          padding:"70px 0px",
          width: "100%",
          overflow: "hidden",
          whiteSpace: "nowrap",
          position: "relative",
          height: "fit-content",
          cursor:"pointer"
        }}
      >
        <motion.div
          animate={{ x: ["120%", "-150%"] }}
          transition={{
            repeat: Infinity,
            duration: 10,
            ease: "linear",
          }}
          style={{
            display: "inline-flex",
          }}
        >
          <img src={image1} alt="Image 1" style={{ width: "200px", margin: "0 10px" }} />
          <img src={image2} alt="Image 2" style={{ width: "200px", margin: "0 10px" }} />
          <img src={image3} alt="Image 3" style={{ width: "200px", margin: "0 10px" }} />
          <img src={image4} alt="Image 4" style={{ width: "200px", margin: "0 10px" }} />
          <img src={image5} alt="Image 5" style={{ width: "200px", margin: "0 10px" }} />
          <img src={image6} alt="Image 6" style={{ width: "200px", margin: "0 10px" }} />
          <img src={image8} alt="Image 8" style={{ width: "200px", margin: "0 10px" }} />
          <img src={image9} alt="Image 9" style={{ width: "200px", margin: "0 10px" }} />
        </motion.div>
      </div>

    </div>
  )
}

export default TopHome