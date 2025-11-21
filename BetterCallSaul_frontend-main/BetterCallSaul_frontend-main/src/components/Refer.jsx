import inviteFriend from '../assets/invitefriend.jpg';
import { useState } from 'react';
import { toast } from 'react-toastify';
const Refer = () => {
  const inviteLink = 'https://better-call-saul-frontend.vercel.app'; // Replace with your actual invite link
  const [copied, setCopied] = useState(false);
  
  const handleCopy = () => {
    navigator.clipboard.writeText(inviteLink).then(() => {
      setCopied(true);
      toast.success("The Link copied successfully")
      setTimeout(() => setCopied(false), 2000); // Reset after 2 seconds
    });
  };
  return (
    <div
      className="w-[100vw] mt-[70px] h-[60vh] bg-cover bg-center"
      style={{ backgroundImage: `url(${inviteFriend})` }}
    >
      <div className="bg-gradient-to-r from-[#f2ede9] via-transparent  to-transparent h-[60vh] flex justify-center items-center">
        <div className='bg-transparent text-white flex flex-col justify-center items-center'>
          <strong className="h-fit font-serif text-white  text-[23px] sm:text-[40px] lg:text-[50px]">Invite your friend</strong>
          <button
            onClick={handleCopy}
            className="px-6 py-3 w-fit p-[5px] hover:backdrop-blur-sm text-white rounded-lg shadow-lg bg-[#39868d] hover:bg-inherit transition duration-150"
          >
            {copied ? 'Link Copied!' : 'Copy Invite Link'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Refer;
