import stargif from '../assets/StarGif.gif'
import emptyStar from '../assets/EmptyStar.png'
const ReviewCard = (params) => {
    const GmailClass = ` font-sm translate-y-[-7px] w-[100%]  text-gray-500  font-sans text-pretty text-[0.6rem] xl:text-[1rem] 2xl:text-[1.3rem]`
    const NameClass = "text-black w-[100%] font-bold  font-sans text-pretty text-[1rem] md:text-[1.3rem] lg:text-[1.7rem] xl:text-[1.9rem] 2xl:text-[2rem]"
    return (
        <>
            {/* write a card component to show the review with the name email and message and rating and make the theme seashell and greenist blue   */}
            <div className=" flex  overflow-hidden px-5 md:pr-14 pr-5 py-2 md:py-9 min-h-[100px]  bg-[#f8e4d5] rounded-full shadow-lg">
                <div className="flex w-full gap-4 md:gap-3 ">
                    <div className='w-[35%] md:w-[7] flex items-center justify-end'>
                    <img src={params.image} alt="profile" className=" object-cover h-[60px] w-[60px] md:w-[150px] md:h-[150px] rounded-[100%]" />
                    </div>
                    <div className='w-full flex flex-col justify-center'>
                        <div className='p-0 m-0'>
                            <h2 className={NameClass}>{params.name}</h2>
                            <h3 className={GmailClass}>{params.email}</h3>
                        </div>
                        <div>
                            {/* render the star accoring to the params.rating which i a number  */}
                            <div className="flex mb-1 items-center space-x-1">
                                {[...Array(5)].map((star, index) => {
                                    return (
                                        <img
                                            key={index}
                                            src={index <= params.rating ? stargif : emptyStar}
                                            alt="star"
                                            className="md:w-8 md:h-8 h-4 w-4"
                                        />
                                    );
                                })}
                            </div>
                        </div>

                        <div className=' max-h-[40px] sm:max-h-[70px] overflow-y-auto scrollbar-thin scrollbar-thumb-[#39868d] scrollbar-track-[#f8e4d5] '>
                            <p className="text-black font-sans text-pretty ml-1 text-[0.9rem] md:text-[1.1rem] xl:text-[1.3rem] 2xl:text-[1.5rem]">{params.message}</p>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default ReviewCard