import saulgoodman from '../assets/saulgoodman-removebg-preview.png'
const Choose = () => {
    const classforstrong = "p-[0]   font-mono text-[15px] sm:text-[20px] lg:text-[30px]"
    return (
        <div className="bg-[seashell] w-[100%]">
            <div className="h-[100px] w-[100%] bg-[seashell] relative translate-y-[-50px] rounded-full"></div>
            <div className=" translate-y-[-40px] flex flex-col lg:text-[1.4rem]  relative left-[10px] sm:left-[4%] md:left-[7%] lg:left-[10%]">
                <h2 style={{ "fontFamily": "Uxumgrotesque, sans-serif" }} className={classforstrong}>Choose Your</h2 >
                <h2 style={{ "fontFamily": "Uxumgrotesque, sans-serif" }} className={classforstrong + " text-[#39868d]"}>Perfect Legal</h2 >
                <h2 style={{ " fontFamily": "Uxumgrotesque, sans-serif" }} className={classforstrong + " text-[#39868d]"}>Professional</h2 >
            </div>
            <div className="translate-y-[-40px] flex flex-col pt-[50px] relative left-[10px] sm:left-[4%] md:left-[7%] lg:left-[10%]">
                <h3>Work smarter with a deep bench of experienced,specialized </h3>
                <h3>legal talent to drive internal business initiatives.</h3>
            </div>

            <div className=" w-[100%] flex items-center justify-center pb-[50px]">
                <div className="md:flex border-[1px] border-black rounded-3xl shadow-lg shadow-black w-[80%] md:h-[400px]">
                    <div className="md:w-[50%] w-[100%] h-[100%]">
                        <div className='p-[30px]  text-[#39868d]  text-[25px] sm:text-[30px] lg:text-[40px]'><strong style={{ "fontFamily": "Uxumgrotesque, sans-serif" }}>Attorneys</strong></div>
                        <div className='pb-[10px] pl-[10px] md:pl-[30px]'>
                            <p>

                                Leverage our network of BigLaw caliber talent to scale your
                                legal function and drive your business needs. Whether you’re
                                looking to make your next hire or fill overflow needs, our lawyers
                                are well positioned to provide action-oriented expertise across
                                a wide range of practice areas.
                            </p>
                        </div>
                        <div className="pb-[20px] pl-[10px] md:pl-[30px] flex flex-col sm:flex-row gap-[10px]">
                            <div className="border-[2px] h-fit w-[140px] text-center sm:w-auto p-[3px] rounded-2xl border-green-700 bg-green-400 text-green-100">Commercial CT</div>
                            <div className="border-[2px] h-fit w-[140px] text-center sm:w-auto p-[3px] rounded-2xl border-blue-700 bg-blue-400 text-blue-100">Privacy</div>
                            <div className="border-[2px] h-fit w-[140px] text-center sm:w-auto p-[3px] rounded-2xl border-red-700 bg-red-400 text-red-100">Litigation</div>
                        </div>
                    </div>
                    <div className="flex lg:items-end overflow-hidden md:h-[100%] rounded-3xl w-[100%] h-[50%] md:w-[60%] bg-radial-bottom-middle from-green-300 via-[seashell] to-[seashell]">
                       <div className='bg-transparent translate-x-[40px] h-[100%] w-[70%]'> <img src={saulgoodman} alt="" /></div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Choose