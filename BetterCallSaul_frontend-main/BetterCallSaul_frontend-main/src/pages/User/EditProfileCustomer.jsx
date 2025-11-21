import { useState } from "react";
import opensvg from "../../assets/editgif.gif";
import DummyProfile from "../../assets/dummyProfile.png";
import Imageinput from "../../components/imageInput";
import crossimDateOfBirth from "../../assets/cross-icon.svg";
import Select from "react-select";
import { useSelector } from "react-redux";
import { options } from "@/Helper/Common/OptionsForForm";
import { SubmitProfileData } from "@/Helper/Customer/EditProfile";
import dotgif from '../../assets/dots.gif'
const EditProfileCustomer = ({ show,setShow }) => {
    const email = useSelector((state) => state.auth.email)
    const image = useSelector((state)=> state.auth.image)
    const [Submitting,SetSubmitting]=useState(false)
    const [Error, SetError] = useState({})
    const [form, setForm] = useState({
        email: email,
        name: "",
        surname: "",
        suggestion: [],
        DateOfBirth: null,
        Sex: ""
    });
    const handleSubmit = async (e) => {
        e.preventDefault();
        SubmitProfileData(SetSubmitting,form,SetError,toggle)
    };
    const handleChange = (event) => {
        const { name, value } = event.target;
        setForm({ ...form, [name]: value });
    };
    const handlesuggestionChange = (selectedOptions) => {
        const suggestion = selectedOptions.map((option) => option.value);
        setForm((prevForm) => ({ ...prevForm, suggestion }));
    };

    const toggle = () => setShow(!show);

    return (
        <div>
            <button
                className="relative ml-[90px] sm:ml-[110px] md:ml-[160px] text-[0.7rem] md:text-[0.9rem] lg:ml-[230px] bottom-[10px] flex p-[0.5px] pr-[2px] md:p-[2px] md:pr-[4px] items-center justify-center rounded-full bg-white border border-black"
                onClick={toggle}
            >
                <img className="md:h-[16px] h-[10px] rounded-full" src={opensvg} alt="" />
                <div>Update</div>
            </button>
            {show && (
                <div className="absolute z-[100] top-0 h-[110vh]   bg-[#fbf8f6] w-full backdrop-blur-sm">
                    <div className="w-[90%] relative left-[5%]">
                        <div className="w-full mt-[10px] absolute md:relative left-[20px]  md:top-0 md:right-0 md:left-0 top-[30px] flex justify-between">
                            <strong className="font-bold text-[2rem]">Edit Your Profile</strong>
                            <button onClick={toggle} className="font-bold text-[1.3rem]">
                                <img src={crossimDateOfBirth} className="h-[20px]" alt="Close" />
                            </button>
                        </div>
                        <div className="w-full  border-b-2 border-gray-600 border-dashed py-4 mt-[30px] flex flex-col md:flex-row items-center ">
                            <div className="w-[25%] hidden md:flex items-center gap-2">
                                <strong className="font-semibold text-[1.3rem]">Profile</strong>
                                <p className="font-light">Set your personal details</p>
                            </div>
                            <div className="md:w-[55%] md:relative absolute top-[400px]  md:top-0 md:right-0 md:left-0">
                                <div className="max-w-lg mx-auto p-6 bg-white rounded-lg shadow-md">
                                    <h2 className="text-2xl font-semibold text-gray-700 mb-4">Personal Information</h2>
                                    <form onSubmit={handleSubmit} className="space-y-4">
                                        <div className="flex gap-2">
                                            <div>
                                                <label htmlFor="name" className="block text-gray-600 font-medium">Name</label>
                                                <input
                                                    type="text"
                                                    id="name"
                                                    name="name"
                                                    value={form.name}
                                                    onChange={handleChange}
                                                    className="w-full px-4 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
                                                    placeholder="e.g. Krishna"
                                                />
                                                {Error.name && <p className="error text-red-500 text-sm font-light">{Error.name}</p>}
                                            </div>
                                            <div>
                                                <label htmlFor="surname" className="block text-gray-600 font-medium">Surname</label>
                                                <input
                                                    type="text"
                                                    id="surname"
                                                    name="surname"
                                                    value={form.surname}
                                                    onChange={handleChange}
                                                    className="w-full px-4 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
                                                    placeholder="e.g. saini"
                                                />
                                                {Error.surname && <p className="error text-red-500 text-sm font-light">{Error.surname}</p>}
                                            </div>
                                        </div>
                                        <div>
                                            <label htmlFor="Date of birth" className="block text-gray-600 font-medium">DateOfBirth</label>
                                            <input
                                                type="date"
                                                id="Date of Birth"
                                                name="DateOfBirth"
                                                value={form.DateOfBirth}
                                                onChange={handleChange}
                                                className="w-full px-4 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
                                            />
                                            {Error.DateOfBirth && <p className="error text-red-500 text-sm font-light">{Error.DateOfBirth}</p>}
                                        </div>
                                        <div>
                                            <label htmlFor="Sex" className="block text-gray-600 font-medium">Sex</label>
                                            <div className="flex gap-3">
                                                <div>
                                                    <input
                                                        type="radio"
                                                        id="male"
                                                        name="Sex"
                                                        value="Male"
                                                        checked={form.Sex === "Male"}  // Check if the selected value is Male
                                                        onChange={handleChange}
                                                        className="px-4 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
                                                    />
                                                    <label htmlFor="male" className="ml-2 text-gray-600">Male</label>
                                                </div>
                                                <div>
                                                    <input
                                                        type="radio"
                                                        id="female"
                                                        name="Sex"
                                                        value="Female"
                                                        checked={form.Sex === "Female"}  // Check if the selected value is Female
                                                        onChange={handleChange}
                                                        className="px-4 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
                                                    />
                                                    <label htmlFor="female" className="ml-2 text-gray-600">Female</label>
                                                </div>
                                                {Error.Sex && <p className="error text-red-500 text-sm font-light">{Error.Sex}</p>}
                                            </div>
                                        </div>
                                        <div>
                                            <label htmlFor="suggestion" className="block text-gray-600 font-medium">Choose suggestion that interest&apos;s you</label>
                                            <Select
                                                options={options}
                                                isMulti
                                                value={options.filter((option) =>
                                                    form.suggestion.includes(option.value)
                                                )}
                                                onChange={handlesuggestionChange}
                                                className="w-full px-4 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
                                            />
                                            {Error.suggestion && <p className="error text-red-500 text-sm font-light">{Error.suggestion}</p>}
                                        </div>
                                        <div className="w-full flex items-center justify-center">
                                            <button
                                                type="submit"
                                                className={`${Submitting?`pointer-events-none`:`cursor-pointer`} w-[90%] md:w-[70%] py-2 px-4 text-xl bg-indigo-600 text-white font-semibold rounded-full shadow-lg hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500`}
                                                onClick={handleSubmit}
                                            >
                                            {
                                                Submitting?<div className="flex items-center justify-center"><div>Updating</div><img src={dotgif} alt="" className="h-[20px]" /></div>:<div>Update</div>
                                            }
                                            </button>
                                        </div>
                                    </form>
                                </div>
                            </div>
                            <div className="md:w-[20%]  flex flex-col items-center justify-center absolute md:relative right-auto md:top-0 md:right-0 md:left-0 top-[120px] md:items-end">
                                <img src={image ? image : DummyProfile} className="w-[220px] h-[220px] object-cover mb-4 rounded-[100%]" alt="Profile" />
                                <Imageinput />
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default EditProfileCustomer;
