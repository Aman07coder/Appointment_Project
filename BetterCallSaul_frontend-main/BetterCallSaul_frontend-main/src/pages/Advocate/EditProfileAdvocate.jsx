import { useState } from "react";
import opensvg from "../../assets/editgif.gif";
import DummyProfile from "../../assets/dummyProfile.png";
import Imageinput from "../../components/imageInput";
import crossimage from "../../assets/cross-icon.svg";
import Select from "react-select";
import { useSelector } from "react-redux";
import { options } from "@/Helper/Common/OptionsForForm";
import { submitfunction } from "@/Helper/Advocate/SubmitProfileData";
import dotgif from '../../assets/dots.gif'
const EditProfileAdvocate = () => {
  const image = useSelector((state) => state.auth.image)
  const email = useSelector((state) => state.auth.email)
  const [updating, setupdating] = useState(false)
  const [show, setShow] = useState(false)
  const [Error, SetError] = useState({})
  const [form, setForm] = useState({
    email: email,
    name: "",
    surname: "",
    WorkAddress: "",
    DateOfBirth: "",
    expertise: [],
    Milestone: "",
    Degree: "",
    University: "",
    YearOfGraduation: 2000,
    AdditionalDetails: "",
    description: "",
    Sex: "",
    experience: 0,
  });
  // Styling for the form
  const InputMainClass = "w-full px-4 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
  const labelClass = "block text-gray-600 font-medium"
  const ErrorClass = "error text-red-500 text-sm font-light"
  const ContainerClass = "w-full border-b-2 border-gray-600 border-dashed py-4 mt-[30px] flex md:flex-row flex-col items-center md:justify-start justify-center gap-[20px]"
  const TagNameClass = "max-w-lg mx-auto p-6 bg-white rounded-lg shadow-md"
  const handleSubmit = async (e) => {
    e.preventDefault();
    submitfunction(setupdating, form, SetError, toggle)
  };
  const handleChange = async (event) => {
    const { name, value } = event.target;
    setForm({ ...form, [name]: value });
  };
  const handleExpertiseChange = (selectedOptions) => {
    const expertise = selectedOptions.map((option) => option.value);
    setForm((prevForm) => ({ ...prevForm, expertise }));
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
        <div className="absolute z-[100] top-0 h-fit   bg-[#fbf8f6] w-full backdrop-blur-sm">
          <div className="w-[90%] relative left-[5%]">
            <div className="w-full mt-[10px]  flex justify-between">
              <strong className="font-bold text-[2rem]">Edit Your Profile</strong>
              <button onClick={toggle} className="font-bold text-[1.3rem]">
                <img src={crossimage} className="h-[20px]" alt="Close" />
              </button>
            </div>
            <div className={ContainerClass}>
              <div className="md:w-[25%] mt-[230px]  md:mt-0  flex flex-col items-start">
                <strong className="font-semibold text-[1.3rem]">Profile</strong>
                <p className="font-light">Set your personal details</p>
              </div>
              <div className="md:w-[55%]">
                <div className={TagNameClass}>
                  <h2 className="text-2xl font-semibold text-gray-700 mb-4">Personal Information</h2>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="flex gap-2">
                      <div>
                        <label htmlFor="name" className={labelClass}>Name</label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          value={form.name}
                          onChange={handleChange}
                          className={InputMainClass + `w-full`}
                          placeholder="e.g. Krishna"
                        />
                        {Error.name && <p className={ErrorClass}>{Error.name}</p>}
                      </div>
                      <div>
                        <label htmlFor="surname" className={labelClass}>Surname</label>
                        <input
                          type="text"
                          id="surname"
                          name="surname"
                          value={form.surname}
                          onChange={handleChange}
                          className={InputMainClass + `w-full`}
                          placeholder="e.g. saini"
                        />
                        {Error.surname && <p className={ErrorClass}>{Error.surname}</p>}
                      </div>
                    </div>
                    <div>
                      <label htmlFor="Sex" className={labelClass}>Sex</label>
                      <div className="flex gap-3">
                        <div>
                          <input
                            type="radio"
                            id="male"
                            name="Sex"
                            value="Male"
                            checked={form.Sex === "Male"}  // Check if the selected value is Male
                            onChange={handleChange}
                            className={InputMainClass}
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
                            className={InputMainClass}
                          />
                          <label htmlFor="female" className="ml-2 text-gray-600">Female</label>
                        </div>
                      </div>
                      {Error.Sex && <p className={ErrorClass}>{Error.Sex}</p>}
                    </div>
                    <div>
                      <label htmlFor="Date of birth" className={labelClass}>Date of Birth</label>
                      <input
                        type="date"
                        id="Date of Birth"
                        name="DateOfBirth"
                        value={form.
                          DateOfBirth}
                        onChange={handleChange}
                        className={InputMainClass + `w-full`}
                      />
                      {Error.DateOfBirth && <p className={ErrorClass}>{Error.DateOfBirth}</p>}
                    </div>
                    <div>
                      <label htmlFor="description" className={labelClass}>Discription</label>
                      <textarea
                        type="text"
                        id="description"
                        name="description"
                        value={form.
                          description}
                        onChange={handleChange}
                        className={InputMainClass + `w-full`}
                        placeholder="Describe yourself"
                      />
                      {Error.description && <p className={ErrorClass}>{Error.description}</p>}
                    </div>
                  </form>
                </div>
              </div>
              <div className="md:w-[20%] md:h-auto w-[180px] h-[200px] md:relative md:top-0 md:left-0 md:right-0 absolute top-[80px] sm:top-[60px] right-auto flex flex-col items-end">
                <img src={image ? image : DummyProfile} className="w-[85%] h-[80%] object-cover mb-4 rounded-full" alt="Profile" />
                <Imageinput />
              </div>
            </div>
            <div className={ContainerClass}>
              <div className="md:w-[25%]">
                <strong className="font-semibold text-[1.3rem]">Professional</strong>
                <p className="md:font-light">Set your professional details</p>
              </div>
              <div className="md:w-[55%]">
                <div className={TagNameClass}>
                  <h2 className="text-2xl font-semibold text-gray-700 mb-4">Professional Information</h2>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <label htmlFor="WorkAddress" className={labelClass}>Complete Work Address</label>
                      <input
                        type="text"
                        id="WorkAddress"
                        name="WorkAddress"
                        value={form.WorkAddress}
                        onChange={handleChange}
                        className={InputMainClass + `w-full`}
                        placeholder="e.g. 2020"
                      />
                      {Error.WorkAddress && <p className={ErrorClass}>{Error.WorkAddress}</p>}
                    </div>
                    <div>
                      <label htmlFor="experience" className={labelClass}>experience</label>
                      <input
                        type="text"
                        id="experience"
                        name="experience"
                        value={form.experience}
                        onChange={handleChange}
                        className={InputMainClass + `w-full`}
                        placeholder="10 years"
                      />
                      {Error.experience && <p className={ErrorClass}>{Error.experience}</p>}
                    </div>
                    <div>
                      <label htmlFor="Expertise" className={labelClass}>Choose Expertise</label>
                      <Select
                        options={options}
                        isMulti
                        value={options.filter((option) =>
                          form.expertise.includes(option.value)
                        )}
                        onChange={handleExpertiseChange}
                        className={InputMainClass + `w-full`}
                      />
                      {Error.expertise && <p className={ErrorClass}>{Error.expertise}</p>}
                    </div>
                    <div>
                      <label htmlFor="Milestones" className={labelClass}>Milestone</label>
                      <textarea
                        type="text"
                        id="Milestone"
                        name="Milestone"
                        value={form.Milestone}
                        onChange={handleChange}
                        className={InputMainClass + `w-full`}
                      />
                      {Error.Milestone && <p className={ErrorClass}>{Error.Milestone}</p>}
                    </div>
                  </form>
                </div>
              </div>
            </div>
            <div className={ContainerClass}>
              <div className="md:w-[25%]">
                <strong className="font-semibold text-[1.3rem]">Educational</strong>
                <p className="font-light">Educational</p>
              </div>
              <div className="md:w-[55%]">
                <div className={TagNameClass}>
                  <h2 className="text-2xl font-semibold text-gray-700 mb-4"> Educational Information</h2>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <label htmlFor="Degree" className={labelClass}>Degree:</label>
                      <input
                        type="text"
                        id="Degree"
                        name="Degree"
                        value={form.Degree}
                        onChange={handleChange}
                        className={InputMainClass + `w-full`}
                        placeholder="e.g. LLB"
                      />
                      {Error.Degree && <p className={ErrorClass}>{Error.Degree}</p>}
                    </div>

                    <div>
                      <label htmlFor="University" className={labelClass}>University/College:</label>
                      <input
                        type="text"
                        id="University"
                        name="University"
                        value={form.University}
                        onChange={handleChange}
                        className={InputMainClass + `w-full`}
                        placeholder="e.g. Harvard University"
                      />
                      {Error.University && <p className={ErrorClass}>{Error.University}</p>}
                    </div>

                    <div>
                      <label htmlFor="YearOfGraduation" className={labelClass}>Year of Graduation:</label>
                      <input
                        type="number"
                        id="YearOfGraduation"
                        name="YearOfGraduation"
                        value={form.YearOfGraduation}
                        onChange={handleChange}
                        className={InputMainClass + `w-full`}
                        placeholder="e.g. 2020"
                      />
                      {Error.YearOfGraduation && <p className={ErrorClass}>{Error.YearOfGraduation}</p>}
                    </div>

                    <div>
                      <label htmlFor="AdditionalDetails" className={labelClass}>Additional Details:</label>
                      <textarea
                        id="AdditionalDetails"
                        name="AdditionalDetails"
                        value={form.
                          AdditionalDetails}
                        onChange={handleChange}
                        className={InputMainClass + `w-full`}
                        placeholder="Any additional education-related info"
                      />
                    </div>
                    <div className="w-full flex items-center justify-center">
                      <button
                        type="submit"
                        className={`${updating ? `pointer-events-none` : `cursor-pointer`} w-[90%] md:w-[70%] py-2 px-4 text-xl bg-indigo-600 text-white font-semibold rounded-full shadow-lg hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500`}
                        onClick={handleSubmit}
                      >
                        {
                          updating ? <div className="flex items-center justify-center"><div>Updating</div><img src={dotgif} alt="" className="h-[20px]" /></div> : <div>Update</div>
                        }
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default EditProfileAdvocate;
