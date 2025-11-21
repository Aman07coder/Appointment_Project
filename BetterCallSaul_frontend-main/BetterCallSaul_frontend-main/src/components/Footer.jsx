import logo from '../assets/logo_footer.png';
import twitterlogo from '../assets/twitter-com.svg';
import instagramLogo from '../assets/instagram-com.svg';
import linkedinLogo from '../assets/linkedin-com.svg';
import facebookLogo from '../assets/facebook-com.svg';
import applestore from '../assets/applelogo.svg';
import playstore from '../assets/playstorelogo.svg';
import { Link, useLocation } from 'react-router-dom';

const Footer = () => {
    const { pathname: path } = useLocation();
    // Function to render links 
    const renderLinks = (title, links) => (
        <div className="mt-[20px] relative  z-10 w-auto flex justify-center">
            <div>
                <h3 className="md:text-[1.3rem] lg:text-[1.6rem] xl:text-[1.8rem]">{title}</h3>
                <ul>
                    {links.map(({ to, text }) => (
                        <li
                            key={to}
                            className={`hover:underline hover:text-blue-300 ml-[2px] list-disc ${path.includes(to) ? "text-blue-300" : "text-slate-200"}`}
                        >
                            <Link to={to}>{text}</Link>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );

    const socialIcons = [
        { src: twitterlogo, alt: "Twitter", href: "/" },
        { src: linkedinLogo, alt: "LinkedIn", href: "/" },
        { src: instagramLogo, alt: "Instagram", href: "/" },
        { src: facebookLogo, alt: "Facebook", href: "/" },
    ];

    const storeIcons = [
        { src: applestore, alt: "App Store" },
        { src: playstore, alt: "Play Store", className: "invert relative top-[-2px] left-[2px]" },
    ];

    return (
        <div className="mt-[20px] text-white lg:text-[1.4rem]">
            <div className="h-[100px] w-[100%] bg-black relative translate-y-[50px] rounded-full"></div>
            <div className="grid pb-[60px]  grid-flow-row grid-cols-1 sm:grid-cols-2 md:grid-cols-4 justify-around  bg-black">
                {/* Logo and Social Icons */}
                <div className="md:flex mt-[20px] relative z-10 w-auto hidden items-start xl:gap-[20px] lg:gap-[30px] justify-center">
                    <div className="flex flex-col justify-around">
                        <Link to="/">
                            <img className="invert h-[60px]" src={logo} alt="Logo" />
                        </Link>
                        <div className="flex p-2 pt-[20px] gap-[10px]">
                            {socialIcons.map(({ src, alt, href }) => (
                                <a key={alt} className="cursor-pointer" href={href}>
                                    <img src={src} alt={alt} />
                                </a>
                            ))}
                        </div>
                        <div className="flex gap-[23px] pt-[20px] xl:scale-110 ">
                            {storeIcons.map(({ src, alt, className = "" }) => (
                                <div
                                    key={alt}
                                    className="h-[50px] w-[50px] cursor-pointer flex items-center justify-center rounded-full bg-[#39868d]"
                                >
                                    <img className={className} src={src} alt={alt} />
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Links Sections */}
                {renderLinks("Legal Services", [
                    { to: "/User/Family Law", text: "Family Law" },
                    { to: "/User/Criminal Law", text: "Criminal Defense" },
                    { to: "/User/Corporate Law", text: "Corporate Law" },
                    { to: "/User/Civil Right Law", text: "Civil Litigation" },
                    { to: "/User/Property Law", text: "Property Disputes" },
                    { to: "/User/Education Law", text: "Education Law" },
                ])}

                {renderLinks("Resources", [
                    { to: "Blog", text: "Legal Blog" },
                    { to: "Cases", text: "Case Studies" },
                    { to: "FAQs", text: "FAQs" },
                    { to: "PrivacyPolicy", text: "Privacy Policy" },
                    { to: "TermAndCondition", text: "Terms & Conditions" },
                ])}

                {/* Contact Section */}
                <div className="mt-[20px] xl:scale-105 relative z-10 w-auto flex justify-center">
                    <div>
                        <h3 className="text-[1.3rem] lg:text-[1.6rem] xl:text-[1.8rem] ml-[10px]">Contact Us</h3>
                        <ul>
                            <li className="hover:text-blue-300 list-disc ml-[15px]">Phone: <span>+123 456 789</span></li>
                            <li className="hover:text-blue-300 list-disc ml-[15px]">Email: <span>betterCallSoul.com</span></li>
                            <li className="hover:text-blue-300 list-disc ml-[15px]">Address: <span>123 Legal Street</span></li>
                        </ul>
                    </div>
                </div>

                {/* Mobile Logo and Social Icons */}
                <div className="md:hidden xl:scale-105 mt-[20px] relative z-10 w-auto flex items-start gap-[30px] justify-center">
                    <div className="flex flex-col justify-around">
                        <Link to="/home">
                            <img className="invert h-[60px]" src={logo} alt="Logo" />
                        </Link>
                        <div className="flex p-2 pt-[20px] gap-[10px]">
                            {socialIcons.map(({ src, alt, href }) => (
                                <a key={alt} className="cursor-pointer" href={href}>
                                    <img src={src} alt={alt} />
                                </a>
                            ))}
                        </div>
                        <div className="flex gap-[23px] pt-[20px]">
                            {storeIcons.map(({ src, alt, className = "" }) => (
                                <div
                                    key={alt}
                                    className="h-[50px] w-[50px] cursor-pointer flex items-center justify-center rounded-full bg-[#39868d]"
                                >
                                    <img className={className} src={src} alt={alt} />
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Footer;
