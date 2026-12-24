import kb from "../assets/eknad.jpg";
import kBrown from "../assets/kBrown.jpeg"
import { useState } from "react";


const Home = () => {
    const [toggle, setToggle] = useState(false)

    return (
        <>
            {/* Page Wrapper-Container */}
            <div className="relative min-h-screen max-w-7xl mx-auto">
                <div
                    className={`fixed top-0 right-0 h-53 w-full bg-slate-900 z-50
                    flex flex-col items-center justify-center gap-5
                    transition-transform duration-300
                    ${toggle ? "translate-x-0" : "translate-x-full"}`}
                >
                    <button
                        className="absolute top-5 right-5 text-white text-xl hover:cursor-pointer"
                        onClick={() => setToggle(false)}
                    >
                        ✕
                    </button>

                    <a
                        href="https://wa.me/message/ZFW7XITMGJIPK1"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-white text-md font-bold hover:text-black hover:bg-white hover:px-2 hover:py-1 hover:rounded-xl transition-all duration-100"
                    >
                        Message
                    </a>

                    <a
                        href="https://linkedin.com/in/eric-kn-adjei"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-white text-md font-bold  hover:text-black hover:bg-white hover:px-2 hover:py-1 hover:rounded-xl transition-all duration-100"
                    >
                        LinkedIn
                    </a>

                    <a
                        href="mailto:adjeieric36@gmail.com"
                        className="text-white text-md font-bold  hover:text-black hover:bg-white hover:px-2 hover:py-1 hover:rounded-xl transition-all duration-100"
                    >
                        Email
                    </a>
                </div>
                <div className="fixed max-w-7xl inset-0 mx-auto overflow-hidden -z-10">

                    {/* Background image */}
                    {/* <div
                        className="absolute inset-0 kenburns-top bg-cover bg-center bg-no-repeat"
                        style={{ backgroundImage: `url(${kBrown})` }}
                    /> */}
                </div>

                {/* Filter Overlay */}
                {/* <div className="fixed max-w-7xl mx-auto inset-0 bg-blue-400/30 -z-10"></div> */}

                {/* Page Content + Footer */}
                <div className="relative z-10 0 ">
                    <div className="font-bold text-center text-slate-700 bg-slate-50 text-ms sm:text-2xl pt-5 sm:pb-5">
                        Profile
                    </div>

                    {/* Navigation Component */}
                    <div className="sticky top-0 bg-slate-50 mb-2 z-20">
                        <div className=" flex flex-col gap-2 p-3 sm:flex-row sm:gap-6 sm:py-3 sm:justify-center">
                            <img
                                className="mx-auto h-24 rounded-full sm:mx-0 sm:shrink-0"
                                src={kb}
                                alt="profile picture"
                            />
                            <div className="space-y-2 text-center sm:text-left">
                                <div className="space-y-0.5">
                                    <p className=" font-semibold text-black text-ms sm:text-base">
                                        Eric Kojo Nartey Adjei
                                    </p>
                                    <p className=" font-medium text-gray-600 text-xs sm:text-base">Software Engineer</p>
                                </div>
                                <a
                                    href="https://wa.me/message/ZFW7XITMGJIPK1"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="hidden sm:inline-block bg-mauve-400 text-xs sm:text-sm rounded-md p-1 font-bold text-white hover:bg-sky-700 hover:text-white active:bg-purple-700 hover:px-2 transition-all duration-300 ease-in-out hover:scale-105"
                                >
                                    Message
                                </a>
                            </div>
                        </div>
                        <div className="hidden text-gray-700 sm:flex flex-col gap-y-5 py-2 items-center text-center bg-slate-100 sm:py-2 justify-center sm:flex-row sm:gap-x-8">
                            <p className="pb-2 text-xs sm:text-base">Mobile: +233550108007</p>

                            <a
                                className=" bg-mauve-400 font-bold text-xs sm:text-sm rounded-md px-1 py-2 text-white hover:text-white hover:bg-sky-700 hover:rounded-md hover:p-2 hover:py-2 active:bg-purple-700 transition-all duration-300 ease-in-out hover:scale-105"
                                href="https://linkedin.com/in/eric-kn-adjei"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                LinkedIn
                            </a>



                            <a
                                href="mailto:adjeieric36@gmail.com"
                                className="bg-mauve-400 text-xs sm:text-sm font-bold rounded-md px-1 py-2 text-white hover:text-white hover:bg-sky-700 hover:rounded-md hover:px-2 hover:py-2 active:bg-purple-700 hover:scale-105 transition-all duration-300 ease-in-out"
                            >
                                Email
                            </a>

                        </div>
                        <button className="absolute top-5 right-5 icon text-4xl sm:hidden hover:scale-110 hover:cursor-pointer onClick={() => setToggle(true)}transition-all" onClick={() => setToggle(true)}>

                        </button>

                        <div className="flex place-content-around h-8">
                            <p className="mb-5 text-xs sm:text-base text-slate-700 font-sans text-center bg-slate-50">
                                RESEARCH FELLOW (DATA INTELLIGENCE & SWARM ANALYTICS LAB)
                            </p>
                        </div>
                    </div>

                    {/* Body */}
                    <div className="grid sm:grid-cols-2  gap-x-5 px-3 gap-y-5 py-2 overflow-y-auto max-w-[90%]  mx-auto">

                        {/* Research Profile */}
                        <div className=" rounded-md bg-slate-200/60 ">
                            <p className="justify-center text-ms sm:text-base text-center font-semibold text-white bg-cyan-600 rounded-t-md">Research Profile
                            </p>
                            <div className="text-xs sm:text-sm text-justify  pt-0.5">
                                <p className="bg-neutral-500 text-white rounded-b-md sm:px-2 py-1 px-2">
                                    Research Fellow at the Data Intelligence and Swarm Analytics Lab (DISAL),
                                    University of Ghana, conducting research in trustworthy artificial intelligence,
                                    machine learning, and cyber-physical systems. Current research focuses on
                                    developing an end-to-end large language model (LLM)-based framework for
                                    multilingual vulnerability detection. Long-term research interests center on secure
                                    AI-assisted software engineering, particularly the detection and mitigation of
                                    vulnerabilities in AI-generated code and their implications for safety-critical cyber-
                                    physical systems.</p>


                            </div>
                        </div>

                        {/* Research Areas */}
                        <div className="rounded-xl bg-slate-200/60 flex flex-col">
                            <p className=" text-center text-ms sm:text-base font-semibold text-white bg-cyan-600 rounded-t-md">Research Areas
                            </p>
                            <div className="text-xs sm:text-sm grid sm:grid-cols-3 text-center pt-0.5 gap-2 flex-1 ">
                                <p className="bg-neutral-500 text-white sm:rounded-br-md px-0.5 py-0.5">
                                    Intelligent Software Systems</p>
                                <p className="bg-neutral-500 text-white  sm:rounded-b-md px-0.5 py-0.5">
                                    Cyber-Physical Systems </p>
                                <p className="bg-neutral-500 text-white  sm:rounded-bl-md px-0.5 py-0.5">
                                    Machine Learning</p>
                                <p className="bg-neutral-500 text-white sm:rounded-r-md px-0.5 py-0.5">Deeping Learning</p>
                                <p className="bg-neutral-500 text-white sm:rounded-md px-0.5 py-0.5">Computer Vision</p>
                                <p className="bg-neutral-500 text-white sm:rounded-l-md px-0.5 py-0.5">Cybersecurity</p>
                                <p className="bg-neutral-500 text-white sm:rounded-tr-md sm:rounded-bl-md px-0.5 py-0.5">Pattern Recognition</p>
                                <p className="bg-neutral-500 text-white  max-sm:rounded-b-md sm:rounded-t-md px-0.5 py-0.5">Large Language
                                    Models (LLMs)</p>

                            </div>
                        </div>

                        {/* Education */}
                        <div className=" rounded-xl bg-slate-200/60 flex flex-col">
                            <p className="justify-center text-center text-ms sm:text-base font-semibold text-white bg-cyan-600 rounded-t-md">Education
                            </p>
                            <div className="text-xs sm:text-sm flex flex-col text-justify  pt-0.5 gap-2 flex-1 ">
                                <p className="bg-neutral-500 text-white  flex flex-col flex-1 py-1 px-2">
                                    <ul className="flex flex-col h-full ">
                                        <li className="font-extrabold">MSc Computer Science</li>
                                        <li className="font-semibold">University of Ghana</li>
                                        <li className="font-semibold pb-2">GPA: 3.80</li>
                                        <li>Thesis: “A Dual-Stream Spatiotemporal Architecture with
                                            Landmark-Guided Fusion for Generalizable Deepfake
                                            Detection”</li>
                                        <li className="italic mt-auto">Supervisor: Prof. Justice Kwame Appati</li>
                                    </ul>
                                </p>
                                <p className="bg-neutral-500 text-white rounded-b-sm flex flex-col flex-1 py-1 px-2">
                                    <ul className="flex flex-col h-full justify-between" >
                                        <li className="font-extrabold">BSc Physics</li>
                                        <li className="font-semibold">University of Ghana</li>
                                        <li className="font-semibold pb-2">GPA: 3.31</li>
                                        <li>Thesis: “Development of pH meter for Cowpea
                                            separation process”</li>
                                        <li className="italic mt-auto">Supervisor: Dr. Amos Kudticher</li>
                                    </ul>
                                </p>



                            </div>
                        </div>

                        {/* Research Experience */}
                        <div className=" rounded-md bg-slate-200/60 flex flex-col text-ms sm:text-base">
                            <p className="justify-center text-center font-semibold text-white bg-cyan-600 rounded-t-md ">Research
                                experience
                            </p> {/*low:max-wide:hidden*/}
                            {/* <p className="hidden justify-center text-ms sm:text-base text-center font-semibold text-white bg-cyan-600 rounded-t-md low:max-wide:block">Research
                                experience <br />(scroll down 👇 for more)
                            </p> */}
                            <div className="text-xs sm:text-sm grid  text-justify  pt-0.5 gap-2 flex-1">
                                <div className="bg-neutral-500 text-white  rounded-b-md  sm:px-1  py-0.5 px-2 max-h-80 overflow-y-auto ">
                                    <p className="font-bold pt-1 py-1 px-2">
                                        DATA INTELLIGENCE & SWARM ANALYTICS LABORATORY (DISAL)
                                    </p> {/*low:max-wide:border low:max-wide:border-purple-500 --for scroll up above---- */}
                                    <ul className="list-disc pl-5 py-1 px-2">
                                        <li>Research Fellow at DISAL conducting research in machine
                                            learning, computer vision, large language models, and
                                            trustworthy AI.</li>
                                        <li>
                                            Mentor and research advisor to undergraduate and
                                            master's students, providing guidance in experimental design, implementation, scientific writing, and publication-
                                            oriented research.
                                        </li>
                                    </ul>
                                    <p className="mt-5 font-bold py-1 px-2">PROJECT</p>
                                    <div className="grid grid-cols-6 gap-x-2 gap-y-1 py-1 px-2">
                                        <p className="italic text-center">
                                            current
                                        </p>
                                        <p className="col-span-5">
                                            End-to-End LLM-Based Framework for Multilingual Vulnerability
                                            Detection in code
                                        </p>
                                        <p className="italic text-center">
                                            2026
                                        </p>
                                        <p className="col-span-5">
                                            Detection and Analysis of Network Protocol Security Breaches in
                                            the GreatRecipesForMe E-Commerce Platform Using Tcpdump,
                                            Wireshark and SIEM tools
                                        </p>
                                        <p className="italic text-center">
                                            2026
                                        </p>
                                        <p className="col-span-5">
                                            Heart Disease Prediction Using a Hybrid
                                            GWO-WOA-AOA Optimized Convolutional Neural
                                            Network
                                        </p>
                                        <p className="italic text-[0.7rem] text-center sm:text-sm ">
                                            2024-2025
                                        </p>
                                        <p className="col-span-5">
                                            A Dual-Stream Spatiotemporal Architecture with Landmark-
                                            Guided Fusion for Generalizable Deepfake Detection
                                        </p>
                                        <p className="italic text-center">
                                            2021
                                        </p>
                                        <p className="col-span-5">
                                            Development of pH meter for Cowpea separation process
                                        </p>

                                    </div>
                                </div>



                            </div>
                        </div>

                        {/* Publication */}
                        <div className=" rounded-md bg-slate-200/60 flex flex-col text-ms sm:text-base">
                            <p className="justify-center text-center font-semibold text-white bg-cyan-600 rounded-t-md "> Publication
                            </p>
                            <div className="text-xs sm:text-sm grid sm:grid-cols-1 text-justify  pt-0.5 gap-2 flex-1">
                                <div className="bg-neutral-500 text-white  rounded-b-md  sm:px-1  py-0.5 px-2  overflow-y-auto ">
                                    <p className="font-bold py-1 px-2">
                                        Journal papers in review
                                    </p>
                                    <div className="grid grid-cols-6 gap-x-2 gap-y-1 py-1 px-2">
                                        <p className="italic text-center">
                                            2026
                                        </p>
                                        <p className="col-span-5">
                                            Adjei, E.K.N., Appati, J.K., Azuponga, A.N., Vulley, E.N. (2026). <span className="italic">A
                                                Dual-Stream Spatiotemporal Architecture with Landmark-
                                                Guided Fusion for Generalizable Deepfake Detection.</span>
                                            IET Biometrics (Computer Vision, Biometrics, Multimedia
                                            Forensics), Manuscript ID: 2353129
                                        </p>
                                    </div>
                                </div>



                            </div>
                        </div>

                        {/* Teaching Experience */}
                        <div className=" rounded-md bg-slate-200/60 flex flex-col text-ms sm:text-base">
                            <p className="justify-center text-center font-semibold text-white bg-cyan-600 rounded-t-md "> Teaching
                                experience
                            </p>
                            <div className="text-xs sm:text-sm grid sm:grid-cols-1 text-justify  pt-0.5 gap-2 flex-1">
                                <div className="bg-neutral-500 text-white  rounded-b-md  sm:px-1  py-0.5 px-2  overflow-y-auto ">
                                    <p className="font-bold py-1 px-2">
                                        University of Ghana
                                        Teaching Assistant, Department of Physics
                                    </p>
                                    <div className="grid grid-cols-6 gap-x-2 gap-y-1 py-1 px-2">
                                        <p className="italic text-center">
                                            2021-2022
                                        </p>
                                        <p className="col-span-5">
                                            <ul className="list-disc">
                                                <li>
                                                    Taught Computational Physics, an undergraduate
                                                    course averaging 30 students per semester, covering
                                                    the following: Monte Carlo methods, Hartree-Fock
                                                    method, Numerical differentiation and integration,
                                                    Systems of linear equations, and Least squares
                                                </li>
                                                <li>
                                                    Managed quizzes and homework assignments,
                                                    including feedback provision
                                                </li>
                                                <li>
                                                    Coordinated grading and labs with a team of 3
                                                    teaching assistants
                                                </li>
                                            </ul>
                                        </p>
                                    </div>
                                    <p className="font-bold py-1 pt-4 px-2">
                                        Tema, Ghana
                                        Teacher of Physics, African Science Academy
                                    </p>
                                    <div className="grid grid-cols-6 gap-x-2 gap-y-1 py-1 px-2">
                                        <p className="italic text-center">
                                            2022-2023
                                        </p>
                                        <p className="col-span-5">
                                            <ul className="list-disc">
                                                <li>
                                                    Delivered A-Level Physics lessons to a cohort of 50
                                                    international female students from across Africa.
                                                </li>
                                                <li>
                                                    Supervised and mentored students on engineering
                                                    club projects and related activities.
                                                </li>
                                                <li>
                                                    Coordinated academic and extracurricular
                                                    timetable, including sports activities
                                                </li>
                                            </ul>
                                        </p>
                                    </div>
                                </div>



                            </div>
                        </div>

                        {/* Professional Training */}
                        <div className=" rounded-md bg-slate-200/60 flex flex-col text-ms sm:text-base">
                            <p className="justify-center text-center font-semibold text-white bg-cyan-600 rounded-t-md "> Professional Training
                            </p>
                            <div className="text-xs sm:text-sm grid  text-justify  pt-0.5 gap-2 flex-1">
                                <div className="bg-neutral-500 text-white  rounded-b-md  sm:px-1  py-0.5 px-2  overflow-y-auto ">
                                    <p className="font-bold py-1 px-2">
                                        Google Cybersecurity
                                    </p>
                                    <div className="grid grid-cols-6 gap-x-2 gap-y-1 py-1 px-2">
                                        <p className="italic text-center">
                                            2026
                                        </p>
                                        <p className="col-span-5">
                                            Completed a nine-course professional training program
                                            developed by Google, covering cybersecurity fundamentals,
                                            network security, threat detection, risk management, and
                                            hands-on security assessments.
                                        </p>
                                    </div>
                                    <p className="font-bold py-1 pt-4 px-2">
                                        Google UI/UX Design
                                    </p>
                                    <div className="grid grid-cols-6 gap-x-2 gap-y-1 py-1 px-2">
                                        <p className="italic text-center">
                                            2026
                                        </p>
                                        <p className="col-span-5">
                                            Completed Google's eight-course professional training
                                            program in user experience design, covering user research,
                                            wireframing, prototyping, usability testing, and design thinking
                                            through hands-on projects and practical assessments.
                                        </p>
                                    </div>
                                    <p className="font-bold py-1 pt-4 px-2">
                                        Cambridge Continuous Professional Development (CPD)
                                        Training for Teachers
                                    </p>
                                    <div className="grid grid-cols-6 gap-x-2 gap-y-1 py-1 px-2">
                                        <p className="italic text-center">
                                            2023
                                        </p>
                                        <p className="col-span-5">
                                            Completed professional training in effective teaching
                                            methodologies, assessment practices, learner engagement,
                                            and classroom management
                                        </p>
                                    </div>
                                </div>



                            </div>
                        </div>

                        {/* Skills */}
                        <div className=" rounded-md bg-slate-200/60 flex flex-col text-ms sm:text-base">
                            <p className="justify-center text-center font-semibold text-white bg-cyan-600 rounded-t-md "> Skills
                            </p>
                            <div className="text-xs sm:text-sm grid  text-justify  pt-0.5 gap-2 flex-1">
                                <div className="bg-neutral-500 text-white  rounded-b-md  sm:px-1  py-0.5 px-2  overflow-y-auto ">

                                    <div className="grid grid-cols-6 gap-x-2 gap-y-1 py-1 px-2">
                                        <p className="italic text-center">
                                            Reseach
                                        </p>
                                        <p className="col-span-5">
                                            Literature Review, Thesis Writing, Manuscript Writing, Peer
                                            Review, Experimental Design, Data Analysis, Statistical,Evaluation, Research Collaboration, Scientific Presentation
                                        </p>
                                    </div>

                                    <div className="grid grid-cols-6 gap-x-2 gap-y-1 py-1 px-2 ">
                                        <p className="italic text-center text-[0.6rem] sm:text-[1rem]">
                                            AI Frameworks
                                        </p>
                                        <p className="col-span-5">
                                            PyTorch, TensorFlow, Keras, Scikit-learn, OpenCV, Numpy,Transformers
                                        </p>
                                    </div>

                                    <div className="grid grid-cols-6 gap-x-2 gap-y-1 py-1 px-2">
                                        <p className="italic text-center">
                                            Programming
                                        </p>
                                        <p className="col-span-5">
                                            MATLAB, Python, JavaScript, TypeScript, C++, SQL, Fortran
                                        </p>
                                    </div>
                                    <div className="grid grid-cols-6 gap-x-2 gap-y-1 py-1 px-2">
                                        <p className="italic text-center">
                                            Application
                                        </p>
                                        <p className="col-span-5">
                                            Tableau, Power BI, MySQL Workbench, MongoDB, Autodesk AutoCAD, Figma, Git, GitHub, LaTeX
                                        </p>
                                    </div>
                                    <div className="grid grid-cols-6 gap-x-2 gap-y-1 py-1 px-2">
                                        <p className="italic text-center">
                                            Platform
                                        </p>
                                        <p className="col-span-5">
                                            Linux (Ubuntu), Google Colab, Jupyter Notebook, VS Code,Docker, Node.js, AWS, Azure, Kaggle
                                        </p>
                                    </div>
                                </div>



                            </div>
                        </div>

                    </div>

                    {/* Footer Section */}
                    <div className=" h-20 bg-slate-100 z-20 ">


                    </div>


                </div>



            </div>
        </>
    );
};

export default Home;
