import { Link } from "react-router-dom";
import { useState, useEffect, useRef } from "react";
const Card = (params) => {
  const [isVisible, setIsVisible] = useState(false);
  const cardRef = useRef(null);
  // Intersection Observer to trigger animation when the card is visible
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 } // Trigger when 10% of the element is visible
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => {
      if (cardRef.current) {
        observer.unobserve(cardRef.current);
      }
    };
  }, []);

  return (
    <div
      ref={cardRef}
      className={`transition-all duration-500 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-20"
      }`}
    >
      <Link
        to={`User/${params.header}`}
        className="shadow-xl shadow-[#614a3b] xl:scale-[1.15]  w-[300px]  rounded-3xl h-[210px] flex flex-col gap-[10px] bg-[#f6cdb2]"
      >
        <div className="mt-[30px] ml-[10px] mr-[10px] h-[35px]">
          <img className="h-[35px]" src={params.logo} alt="" />
        </div>
        <strong className="hover:text-[#39868d] hover:underline cursor-pointer text-black ml-[10px] mr-[10px] text-[1.4rem] text-center">
          {params.header} {`➡`}
        </strong>
        <div className="mb-[30px] ml-[10px] mr-[10px] text-[0.8rem]">
          {params.content}
        </div>
      </Link>
    </div>
  );
};

export default Card;
