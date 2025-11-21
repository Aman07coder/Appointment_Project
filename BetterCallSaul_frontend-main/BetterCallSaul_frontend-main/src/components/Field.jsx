import { useState } from 'react';
import Card from './card';
import cardimg from '../assets/field.png';
import underlindimage from '../assets/underimage.png';
import { header } from '@/Helper/Common/Header';
import { headerContent } from '@/Helper/Common/HeaderContent';
const Field = () => {
    const [show, setshow] = useState(6);
    const toogle = () => {
        show === 6 ? setshow(header.length) : setshow(6)
    }
    return (
        <div className="bg-[seashell]">
            <div className="w-full mx-auto h-auto">
                <div className="pt-[20px] pb-[30px] font-sans lg:pt-[40px] md:pt-[30px] flex flex-col">
                    <strong className="w-full text-center font-serif text-[28px] lg:text-[38px]">Tailored Legal Services for Every</strong>
                    <div className="w-full flex flex-col items-center justify-center">
                        <strong className="w-full text-[#39868d] text-center font-serif text-[30px] md:text-[40px] lg:text-[45px]">Challenge</strong>
                        <div>
                            <img src={underlindimage} className="w-[170px]" alt="" />
                        </div>
                    </div>
                </div>
                <button onClick={toogle} className="absolute right-[40px] rounded-full hover:bg-black hover:text-white p-[10px] border border-black">
                    {(show===6)? (<div>Show All</div>) :<div>Show less</div>}
                </button>
                <div className="mt-[40px] w-[90%] bg-[seashell] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 ml-[5%] xl:gap-y-[70px]  gap-6 p-6">
                    {header.map((headercontent, index) => {
                        if (index < show) {
                            return (
                                <div className="flex items-center justify-center" key={index}>
                                    <Card
                                        logo={cardimg}
                                        header={headercontent}
                                        content={headerContent[index]}
                                    />
                                </div>
                            );
                        }
                        return null; 
                    })}
                </div>
            </div>
        </div>
    );
};

export default Field;
