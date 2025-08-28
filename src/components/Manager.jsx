import React from "react";

const Manager = () => {
    return (
        <>
            <div className='bg-[#252525] bg-[radial-gradient(#ffffff33_1px,#00091d_1px)] bg-[size:20px_20px]'>
                <div className="flex flex-col lg:flex-row items-center p-2 md:p-0 lg:min-h-screen relative mt-16 md:mt-20 pb-8 lg:pb-0">
                    {/* Left Section - Hero Content */}
                    <div className="flex-1 flex flex-col items-start text-left px-4 lg:px-16 lg:pl-64">
                        <p className="text-green-400 text-base lg:text-lg mt-16 lg:mt-32 mb-6">
                            Restricted by opportunities?
                        </p>

                        <h1 className="text-white font-bold text-5xl lg:text-7xl leading-tight mb-12">
                            Get the tech career <br /> you deserve. Faster.
                        </h1>

                        {/* Statistics Section */}
                        <div className="flex flex-col gap-6 mb-8 w-full max-w-xl">
                            <div className="flex items-center gap-4">
                                <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                                    <span className="text-white text-sm">✓</span>
                                </div>
                                <p className="text-white text-lg">
                                    <span className="font-bold">128% average hike</span> 
                                    <span className="text-gray-400"> via our placement cell</span>
                                </p>
                            </div>

                            <div className="flex items-center gap-4">
                                <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                                    <span className="text-white text-sm">✓</span>
                                </div>
                                <p className="text-white text-lg">
                                    <span className="font-bold">1.5 Lac+ learners</span> 
                                    <span className="text-gray-400"> cracked top tech companies</span>
                                </p>
                            </div>

                            <div className="flex items-center gap-4">
                                <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                                    <span className="text-white text-sm">✓</span>
                                </div>
                                <p className="text-white text-lg">
                                    <span className="font-bold">1,400+ alumni in MAANG</span> 
                                    <span className="text-gray-400"> & 103 unicorn startups</span>
                                </p>
                            </div>
                        </div>

                        <p className="text-gray-400 text-lg mb-8">
                            Structured coding courses that get you there faster with confidence.
                        </p>

                        <button className="px-6 py-3 flex items-center justify-center bg-orange-500 text-white font-bold text-xl rounded-lg hover:bg-orange-400 transition-colors">
                            Explore offerings
                            <span className="ml-2">
                                <img className='h-5 text-gray-300' src="/icons/arrow.png" alt="" />
                            </span>
                        </button>
                    </div>

                    {/* Right Section - Course Finder Form */}
                    <div className="flex-shrink-0 w-full max-w-md lg:max-w-sm xl:max-w-md mt-12 lg:mt-0 lg:mr-12 mb-8 lg:mb-0">
                        <div className="bg-white rounded-2xl p-6 shadow-2xl mx-4 lg:mx-0">
                            <h2 className="text-xl font-semibold text-gray-800 mb-6">
                                Let's find the right course for you
                            </h2>

                            <form className="space-y-6">
                                {/* Experience Section */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-3">
                                        Experience
                                    </label>
                                    <div className="space-y-2">
                                        <label className="flex items-center">
                                            <input 
                                                type="radio" 
                                                name="experience" 
                                                value="working-technical" 
                                                className="mr-3 text-orange-500"
                                            />
                                            <span className="text-sm text-gray-700">Working Professional - Technical Roles</span>
                                        </label>
                                        <label className="flex items-center">
                                            <input 
                                                type="radio" 
                                                name="experience" 
                                                value="working-non-technical" 
                                                className="mr-3 text-orange-500"
                                            />
                                            <span className="text-sm text-gray-700">Working Professional - Non Technical</span>
                                        </label>
                                        <label className="flex items-center">
                                            <input 
                                                type="radio" 
                                                name="experience" 
                                                value="college-final" 
                                                className="mr-3 text-orange-500"
                                            />
                                            <span className="text-sm text-gray-700">College Student - Final Year</span>
                                        </label>
                                        <label className="flex items-center">
                                            <input 
                                                type="radio" 
                                                name="experience" 
                                                value="college-pre-final" 
                                                className="mr-3 text-orange-500"
                                            />
                                            <span className="text-sm text-gray-700">College Student - 1st to Pre-final Year</span>
                                        </label>
                                        <label className="flex items-center">
                                            <input 
                                                type="radio" 
                                                name="experience" 
                                                value="others" 
                                                className="mr-3 text-orange-500"
                                            />
                                            <span className="text-sm text-gray-700">Others</span>
                                        </label>
                                    </div>
                                </div>

                                {/* Topic of Interest */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Select topic of interest
                                    </label>
                                    <select className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500">
                                        <option value="">Select your options/choices</option>
                                        <option value="web-dev">Web Development</option>
                                        <option value="data-science">Data Science</option>
                                        <option value="machine-learning">Machine Learning</option>
                                        <option value="mobile-dev">Mobile Development</option>
                                        <option value="devops">DevOps</option>
                                    </select>
                                </div>

                                {/* Name */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Name
                                    </label>
                                    <input 
                                        type="text" 
                                        placeholder="Enter name"
                                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                                    />
                                </div>

                                {/* Phone Number */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Phone Number
                                    </label>
                                    <input 
                                        type="tel" 
                                        placeholder="Enter phone number"
                                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                                    />
                                </div>

                                {/* Email */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Email
                                    </label>
                                    <input 
                                        type="email" 
                                        placeholder="Enter email"
                                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                                    />
                                </div>

                                {/* Submit */}
                                <button 
                                    type="submit"
                                    className="w-full bg-orange-500 text-white font-semibold py-3 px-4 rounded-lg hover:bg-orange-600 transition-colors"
                                >
                                    Find your course
                                </button>
                            </form>
                        </div>
                    </div>
                </div>

                {/* Our Offerings Section */}
                <div className="bg-slate-50 pt-16 pb-8">
                    <div className="flex px-4 md:px-64">
                        <h2 className="text-6xl md:text-8xl lg:text-[112px] font-bold text-black opacity-15 text-start flex gap-16">
                            <div className="border-l-2 border-dotted border-black h-48 md:h-72 mt-[-20px] md:mt-[-50px]"></div>
                            OUR OFFERINGS
                        </h2>
                    </div>

                    <div className="mt-6 max-w-3xl w-full flex items-start">
                        <img src="/icons/bootcampicon.svg" className='px-4 md:px-[204px] mt-[-45px]' alt="" />

                        <p className="text-xl flex items-center justify-center ml-[-50px] md:ml-[-226px] mt-[-18px] gap-3 text-black font-bold">
                            Job Bootcamp <br />
                            <span className="text-sm text-black rounded-e-full h-7 w-32 text-center flex items-center justify-center bg-blue-200">For graduates</span>
                        </p>
                    </div>

                    <div className="flex px-4 md:px-64 mt-8">
                        <div className="border-l-2 border-dotted border-black h-72 mt-[-50px]"></div>

                        <div className="px-4 md:px-9 flex flex-col md:flex-row justify-center gap-8">
                            {/* card 1 */}
                            <button className="w-full md:w-[434px] h-44 rounded-lg cursor-pointer">
                                <div className="bg-blue-50 flex flex-col md:flex-row items-center justify-center h-32 gap-2 p-4">
                                    <div className="bg-white h-20 w-20 rounded-full p-2 flex-shrink-0">
                                        <img
                                            src="/icons/fullstack.svg"
                                            alt="Full Stack Web Development"
                                            className="h-12 w-12 items-center justify-center mt-2 ml-2"
                                        />
                                    </div>
                                    <h3 className="text-lg font-bold mt-4 text-center md:text-left">Full Stack Web Development with <br /> GenAI</h3>
                                </div>
                               
                                <div className="bg-white p-2 flex flex-col md:flex-row gap-2 md:gap-6 text-center">
                                    <p className="text-gray-700 text-sm">140+ Hrs of content</p>
                                    <p className="text-gray-700 text-sm">600+ Problems</p>
                                    <p className="text-gray-700 text-sm">10k+ Learners</p>
                                </div>
                            </button> 
                           
                            {/* card 2 */}
                            <div className="w-full md:w-[434px] h-44 rounded-lg overflow-hidden shadow-lg">
                                <div className="bg-blue-50 flex flex-col md:flex-row items-center justify-center h-32 gap-2 p-4">
                                    <div className="bg-white h-20 w-20 rounded-full p-2 flex-shrink-0">
                                        <img
                                            src="/icons/fullstack.svg"
                                            alt="Full Stack Web Development"
                                            className="h-12 w-12 items-center justify-center mt-2 ml-2"
                                        />
                                    </div>
                                    <h3 className="text-lg font-bold mt-4 text-center md:text-left">Full Stack Web Development with <br /> GenAI</h3>
                                </div>
                                
                                <div className="bg-white p-2 flex flex-col md:flex-row gap-2 md:gap-6 text-center">
                                    <p className="text-gray-700 text-sm">140+ Hrs of content</p>
                                    <p className="text-gray-700 text-sm">600+ Problems</p>
                                    <p className="text-gray-700 text-sm">10k+ Learners</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* IIT Certifications Section */}
                <div className='bg-[#f8f8ef] py-8'>
                    <div className="border-l-2 border-dotted border-black h-16 ml-8 md:ml-64"></div>
                    <div className="mt-6 max-w-3xl w-full flex items-start">
                        <img src="/icons/scroll.svg" className='px-8 md:px-[236px] mt-[-24px]' alt="" />

                        <p className="text-xl flex flex-col items-start ml-[-50px] md:ml-[-226px] mt-[-18px] gap-9 text-black font-bold">
                            IIT Certifications <br />
                            <span className="text-sm text-[#f8916c] rounded-full h-8 w-32 flex items-center justify-center bg-[#745e39]">For graduates</span>
                        </p>
                    </div>

                    <div className="flex flex-col md:flex-row gap-4 md:gap-8 items-center justify-center mt-8">
                        <button className="w-full max-w-xs md:w-72 h-[380px] rounded-lg overflow-hidden shadow-lg border border-[#e0c7bc]">
                            <div className="bg-slate-100 flex flex-col items-center h-80 gap-2">
                                <div className="bg-slate-100">
                                    <img
                                        src="/icons/iitimage.png"
                                        alt=""
                                        className="mt-2 p-3"
                                    />
                                </div>

                                <div className="bg-white ml-[-199px] mt-[-41px] h-9 w-9 rounded-md">
                                    <img src="/icons/frame.svg" className='mt-1 ml-1' alt="" />
                                </div>

                                <h3 className="text-lg font-bold text-start ml-4 p-2">PG Certification in Data Analytics with GenAI</h3>
                                <span className="text-sm text-[#4f4642] rounded-e-full h-8 w-52 ml-[-29px] flex items-center justify-center bg-[#f8f7f5]">E&ICT Academy, IIT Guwahati</span>
                            </div>

                            <hr className="border-gray-300 mx-4 bg-slate-100" />

                            <div className="bg-slate-100 p-5 flex flex-row gap-6">
                                <div className="flex justify-between w-full">
                                    <div className="flex gap-2">
                                        <img src="/icons/chatgpt.png" alt="" className="w-6 h-6" />
                                        <img src="/icons/meta.svg" alt="" className="w-6 h-6" />
                                        <img src="/icons/meta1.svg" alt="" className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <p className="text-gray-700 text-sm">6 months</p>
                                    </div>
                                </div>
                            </div>
                        </button>

                        <button className="w-full max-w-xs md:w-72 h-[380px] rounded-lg overflow-hidden shadow-lg border border-[#e0c7bc]">
                            <div className="bg-slate-100 flex flex-col items-center h-80 gap-2">
                                <div className="bg-slate-100">
                                    <img
                                        src="/icons/iitimage.png"
                                        alt=""
                                        className="mt-2 p-3"
                                    />
                                </div>

                                <div className="bg-white ml-[-199px] mt-[-41px] h-9 w-9 rounded-md">
                                    <img src="/icons/frame1.webp" className='rounded-md' alt="" />
                                </div>

                                <h3 className="text-lg text-start ml-3 font-bold p-3">PG Certification in Data Science with GenAI</h3>
                                <span className="text-sm text-[#4f4642] rounded-e-full h-8 w-52 ml-[-29px] flex items-center justify-center bg-[#f8f7f5]">E&ICT Academy, IIT Guwahati</span>
                            </div>

                            <hr className="border-gray-300 mx-4 bg-slate-100" />

                            <div className="bg-slate-100 p-5 flex flex-row gap-6">
                                <div className="flex justify-between w-full">
                                    <div className="flex gap-2">
                                        <img src="/icons/meta2.png" className='h-6 w-6' alt="" />
                                        <img src="/icons/meta7.png" className='h-6 w-6' alt="" />
                                        <img src="/icons/meta8.png" className='h-6 w-6' alt="" />
                                    </div>
                                    <div>
                                        <p className="text-gray-700 text-sm">9 months</p>
                                    </div>
                                </div>
                            </div>
                        </button>

                        <button className="w-full max-w-xs md:w-72 h-[380px] rounded-lg overflow-hidden shadow-lg border border-[#e0c7bc]">
                            <div className="bg-slate-100 flex flex-col items-center h-80 gap-2">
                                <div className="bg-slate-100">
                                    <img
                                        src="/icons/iitimage.png"
                                        alt=""
                                        className="mt-2 p-3"
                                    />
                                </div>

                                <div className="bg-white ml-[-199px] mt-[-41px] h-9 w-9 rounded-md">
                                    <img src="/icons/frame1.webp" className='rounded-md' alt="" />
                                </div>

                                <h3 className="text-lg font-bold text-start ml-2 p-3">Advanced Certification in GenAI for Non-Tech Professionals</h3>
                                <span className="text-sm text-[#4f4642] rounded-e-full h-8 w-52 ml-[-29px] flex items-center justify-center bg-[#f8f7f5]">IITM Pravartak, TIH IIT Madras</span>
                            </div>

                            <hr className="border-gray-300 mx-4 bg-slate-100" />

                            <div className="bg-slate-100 p-5 flex flex-row gap-6">
                                <div className="flex justify-between w-full">
                                    <div className="flex gap-2">
                                        <img src="/icons/meta3.png" className='h-6 w-6' alt="" />
                                        <img src="/icons/meta4.png" className='h-6 w-6' alt="" />
                                        <img src="/icons/meta5.png" className='h-6 w-6' alt="" />
                                    </div>
                                    <div>
                                        <p className="text-gray-700 text-sm">6 months</p>
                                    </div>
                                </div>
                            </div>
                        </button>
                    </div>

                    <span className="text-sm font-bold text-[#f8916c] rounded-full h-6 w-40 flex items-center justify-center bg-[#745e39] ml-8 md:ml-72 mt-9">For college students</span>

                    <div className="flex flex-col lg:flex-row gap-4 lg:gap-8 items-center justify-center flex-wrap mt-8">
                        <button className="w-full max-w-xs md:w-72 h-[380px] rounded-lg overflow-hidden shadow-lg border border-[#e0c7bc]">
                            <div className="bg-slate-100 flex flex-col items-center h-80 gap-2">
                                <div className="bg-slate-100">
                                    <img
                                        src="/icons/iitimage.png"
                                        alt=""
                                        className="mt-2 p-3"
                                    />
                                </div>

                                <div className="bg-white ml-[-199px] mt-[-41px] h-9 w-9 rounded-md">
                                    <img src="/icons/frame.svg" className='mt-1 ml-1' alt="" />
                                </div>

                                <h3 className="text-lg font-bold text-start ml-2 p-3">Training and Internship Certification in Advanced DSA</h3>
                                <span className="text-sm text-[#4f4642] rounded-e-full h-8 w-32 ml-[-122px] flex items-center justify-center bg-[#f8f7f5]">IITM Pravartak</span>
                            </div>

                            <hr className="border-gray-300 mx-4 bg-slate-100" />

                            <div className="bg-slate-100 p-5 flex flex-row gap-6">
                                <div className="flex justify-between w-full">
                                    <div className="flex gap-2">
                                        <img src="/icons/meta3.png" className='h-6 w-6' alt="" />
                                        <img src="/icons/meta4.png" className='h-6 w-6' alt="" />
                                        <img src="/icons/meta5.png" className='h-6 w-6' alt="" />
                                        <img src="/icons/meta6.png" className='h-6 w-6' alt="" />
                                    </div>
                                    <div>
                                        <p className="text-gray-700 text-sm">4 months</p>
                                    </div>
                                </div>
                            </div>
                        </button>

                        <button className="w-full max-w-xs md:w-72 h-[380px] rounded-lg overflow-hidden shadow-lg border border-[#e0c7bc]">
                            <div className="bg-slate-100 flex flex-col items-center h-80 gap-2">
                                <div className="bg-slate-100">
                                    <img
                                        src="/icons/iitimage.png"
                                        alt=""
                                        className="mt-2 p-3"
                                    />
                                </div>

                                <div className="bg-white ml-[-199px] mt-[-41px] h-9 w-9 rounded-md">
                                    <img src="/icons/frame1.webp" className='rounded-md' alt="" />
                                </div>

                                <h3 className="text-lg font-bold text-start ml-2 p-3">Training and Internship Certification in Data Analytics</h3>
                                <span className="text-sm text-[#4f4642] rounded-e-full h-8 w-52 ml-[-22px] flex items-center justify-center bg-[#f8f7f5]">E&ICT Academy, IIT Guwahati</span>
                            </div>

                            <hr className="border-gray-300 mx-4 bg-slate-100" />

                            <div className="bg-slate-100 p-5 flex flex-row gap-6">
                                <div className="flex justify-between w-full">
                                    <div className="flex gap-2">
                                        <img src="/icons/meta2.png" className='h-6 w-6' alt="" />
                                        <img src="/icons/meta7.png" className='h-6 w-6' alt="" />
                                        <img src="/icons/meta8.png" className='h-6 w-6' alt="" />
                                        <img src="/icons/meta1.svg" className='h-6 w-6' alt="" />
                                    </div>
                                    <div>
                                        <p className="text-gray-700 text-sm">6 months</p>
                                    </div>
                                </div>
                            </div>
                        </button>

                        <button className="w-full max-w-xs md:w-72 h-[380px] rounded-lg overflow-hidden shadow-lg border border-[#e0c7bc]">
                            <div className="bg-slate-100 flex flex-col items-center h-80 gap-2">
                                <div className="bg-slate-100">
                                    <img
                                        src="/icons/iitimage.png"
                                        alt=""
                                        className="mt-2 p-3"
                                    />
                                </div>

                                <div className="bg-white ml-[-199px] mt-[-41px] h-9 w-9 rounded-md">
                                    <img src="/icons/frame1.webp" className='rounded-md' alt="" />
                                </div>

                                <h3 className="text-lg font-bold text-start ml-2 p-3">Training and Internship Certification in Full Stack Web Development</h3>
                                <span className="text-sm text-[#4f4642] rounded-e-full h-8 w-32 ml-[-122px] flex items-center justify-center bg-[#f8f7f5]">IITM Pravartak</span>
                            </div>

                            <hr className="border-gray-300 mx-4 bg-slate-100" />

                            <div className="bg-slate-100 p-5 flex flex-row gap-6">
                                <div className="flex justify-between w-full">
                                    <div className="flex gap-2">
                                        <img src="/icons/meta3.png" className='h-6 w-6' alt="" />
                                        <img src="/icons/meta4.png" className='h-6 w-6' alt="" />
                                        <img src="/icons/meta5.png" className='h-6 w-6' alt="" />
                                        <img src="/icons/meta6.png" className='h-6 w-6' alt="" />
                                    </div>
                                    <div>
                                        <p className="text-gray-700 text-sm">6 months</p>
                                    </div>
                                </div>
                            </div>
                        </button>
                    </div>
                    
                    <img src="/icons/mask-group.png" alt="" className="w-full mt-8" />
                </div>
            </div>
        </>
    )
}

export default Manager;