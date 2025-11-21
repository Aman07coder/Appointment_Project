import { useState, useRef } from "react";
import axios from "axios";
import { useSelector } from "react-redux";
import crossimage from '../assets/cross-icon.svg'
import opensvg from '../assets/editgif.gif'
import {toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css'; 
const UploadImage = () => {
    const email = useSelector((state) => state.auth.email);
    const role =useSelector((state)=> state.auth.role);
    const [image, setImage] = useState(null);
    const [loading, setLoading] = useState(false);
    const [successMessage, setSuccessMessage] = useState("");
    const [errorMessage, setErrorMessage] = useState("");
    const [show, setshow] = useState(false);

    const fileInputRef = useRef(null); 
    // this function is used to toggle the modal
    const toggle = () => {
        setshow(!show);
        setLoading(false);
        setSuccessMessage('');
        setErrorMessage('');
        setImage(null);
        if (!show) {
            window.scrollTo(0, 0);
            document.body.style.overflow = 'hidden';
        }
        else {
            document.body.style.overflow = '';
        }
    };
    // this function is used to handle the file change
    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            if (!file.type.startsWith('image/')) {
                toast.info("Only image files are allowed.");
                return;
            }
            if (file.size > 5 * 1024 * 1024) {  
                toast.info("File size exceeds the 5MB limit.");
                return;
            }
            setImage(file);
            setErrorMessage(''); 
        }
    };


    const handleDragOver = (e) => {
        e.preventDefault();
        e.stopPropagation();
    };
    // this function is used to handle the drop event`
    const handleDrop = (e) => {
        e.preventDefault();
        e.stopPropagation();
        const file = e.dataTransfer.files[0];
        if (file) {
            if (!file.type.startsWith('image/')) {
                toast.info("Only image files are allowed.");
                return;
            }
            if (file.size > 5 * 1024 * 1024) {
                toast.info("File size exceeds the 5MB limit.");
                return;
            }
            setImage(file);
            setErrorMessage('');
        }
    };
   
    // this function is used to upload the image
    const handleUpload = async (e) => {
        e.preventDefault();
        console.log(email)
        if (!image) {
            toast.info("Image is required.");
            return;
        }

        setLoading(true);
        setErrorMessage("");
        setSuccessMessage("");

        const formData = new FormData();
        formData.append("email", email);
        formData.append("image", image);

        try {
            const response = await axios.put(`http://localhost:3000/profileimage/${role=="Customer"?`user`:`advocate`}`, formData, {
                headers: {
                    "Content-Type": "multipart/form-data",
                },
            });

            if (response.status === 200) {
                setSuccessMessage("Profile image uploaded successfully!");
                toast.success("Profile image uploaded successfully!")
                toggle()
            }
        } catch (error) {
            console.error("Error uploading image:", error);
            toast.error("Error uploading image.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <div className="flex w-[100%] items-center justify-center">
            <div
            role="button"
             className=" w-[80px] flex items-center justify-center rounded-full bg-white border border-black" onClick={toggle}>
                <img className="md:h-[16px] h-[10px] rounded-full" src={opensvg} alt="" /> <div>Update</div>
            </div>
            </div>
            <div className={`${!show ? 'hidden' : ''} fixed z-[1000] left-0 top-0 w-[100vw] h-[100vh] flex backdrop-blur-sm flex-col justify-center items-center`}>
                <button onClick={toggle} className="absolute top-[40px] right-[20px]">
                    <img
                        className="w-[30px] h-[30px]"
                        src={crossimage}
                        alt="crossimage"/>
                </button>
                <h2>Upload Profile Image</h2>
                <form className="flex">
                    <div className="w-[90vw] h-[50vh] flex items-center justify-center border-[2px] cursor-pointer border-dashed border-[#ccc] rounded-3xl mb-[20px] p-[20px]">
                        <div
                            className="w-fit h-auto rounded-3xl flex flex-col gap-[50px]"
                            onDragOver={handleDragOver}
                            onDrop={handleDrop}
                            onClick={() => fileInputRef.current.click()} 
                        >
                            {image ? (
                                <p className="block">{image.name}</p>
                            ) : (
                                <p className="block text-center">Drag and drop an image here, or click to select</p>
                            )}
                            <input
                                type="file"
                                accept="image/*"
                                className="hidden" 
                                onChange={handleFileChange}
                                ref={fileInputRef}
                                required
                            />
                        </div>

                    </div>
                </form>
                <button onClick={handleUpload} className=" border-[2px] p-[4px] rounded-full border-cyan-700 " type="submit" disabled={loading}>
                    {loading ? "Uploading..." : "Upload Image"}
                </button>

                {successMessage && <p style={{ color: "green" }}>{successMessage}</p>}
                {errorMessage && <p style={{ color: "red" }}>{errorMessage}</p>}
            </div>
        </>
    );
};

export default UploadImage;
