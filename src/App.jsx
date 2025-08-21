import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { LuMenu } from "react-icons/lu";
import { FaAngleDoubleUp } from "react-icons/fa";

export default function App() {
  let [resMenu, setResMenu] = useState(false)
  let [showUpBtn, setShowUpBtn] = useState(false)

  useEffect(()=>{
    let handleScroll = () =>{
    if(window.scrollY>=600){
      setShowUpBtn(true)
    }
    else{
      setShowUpBtn(false)
    }
  }

    window.addEventListener('scroll',handleScroll)
    return()=>window.removeEventListener('scroll',handleScroll)
  },[])

  const scrollToTop = () =>{
    window.scrollTo({top:0,behavior:"smooth"})
  }

  return (
    <div className="min-h-screen bg-gray-100 text-gray-900">
      {/* Navbar */}
      <nav className="flex justify-between items-center lg:py-6 py-4 lg:px-8 px-6 shadow-md bg-white">
        <h1 className="text-2xl font-bold bg-gradient-to-br from-20% from-pink-300 to-80% to-blue-500 bg-clip-text text-transparent">Vinod Londhe</h1>
        <div onClick={() => setResMenu(true)} className="text-[24px] text-blue-500 lg:hidden block"><LuMenu /></div>
        <div className={`bg-blue-200 lg:h-0 h-[100vh] lg:px-0 px-5 lg:py-0 py-4 lg:max-w-full flex lg:items-center lg:gap-10 gap-0 lg:flex-row lg:static fixed top-0 flex-col ${resMenu ? "left-0 w-[80%]" : "left-[-500px]"} duration-300 `}>
          <div onClick={() => setResMenu(false)} className="text-right lg:hidden block">
            <span className="text-[24px]">&times;</span>
          </div>
          <a href="#about" className="hover:text-blue-600 font-[500] text-gray-800 lg:leading-[24px] leading-[32px] pb-1 relative group">
            About
            <span className="absolute group-hover:left-0 right-0 group-hover:w-full duration-300 bottom-0 w-0 h-0.5 bg-blue-500"></span>
          </a>
          <a href="#skills" className="hover:text-blue-600 font-[500] text-gray-800 lg:leading-[24px] leading-[32px] pb-1 relative group">
            Skills
            <span className="absolute group-hover:left-0 right-0 group-hover:w-full duration-300 bottom-0 w-0 h-0.5 bg-blue-500"></span>
          </a>
          <a href="#projects" className="hover:text-blue-600 font-[500] text-gray-800 lg:leading-[24px] leading-[32px] pb-1 relative group">
            Projects
            <span className="absolute group-hover:left-0 right-0 group-hover:w-full duration-300 bottom-0 w-0 h-0.5 bg-blue-500"></span>
          </a>
          <a href="#contact" className="hover:text-blue-600 font-[500] text-gray-800 lg:leading-[24px] leading-[32px] pb-1 relative group">
            Contact
            <span className="absolute group-hover:left-0 right-0 group-hover:w-full duration-300 bottom-0 w-0 h-0.5 bg-blue-500"></span>
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center h-[80vh] text-center px-6 bg-blue-100">
        <motion.h2
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl font-bold"
        >
          Hi, I’m <span className="bg-gradient-to-br from-20% from-pink-300 to-80% to-blue-500 bg-clip-text text-transparent">Vinod Londhe</span>
        </motion.h2>
        <p className="mt-4 text-lg text-gray-600">
          A passionate Frontend Developer | MERN Stack Enthusiast
        </p>

        <div className="mt-6 flex space-x-4">
          {/* View Work Button */}
          <a
            href="#projects"
            className="px-6 py-3 bg-blue-500 text-white rounded-lg shadow-lg duration-300 hover:bg-blue-700"
          >
            View My Work
          </a>

          {/* Resume Button */}
          <a
            href="/Vinod_Londhe_Full_Stack_Developer.pdf"
            download
            className="px-6 py-3 bg-gray-900 text-white rounded-lg shadow-lg duration-300 hover:bg-gray-700"
          >
            📄 Download Resume
          </a>
        </div>
      </section>

      {/* About */}
      <section id="about" className="max-w-4xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold mb-6">About Me</h2>
        <p className="text-gray-700 leading-relaxed">
          I am a fresher developer with strong skills in React.js, Node.js, and MongoDB.
          I enjoy building clean, interactive, and responsive websites.
          I am looking for opportunities to apply my knowledge and grow in a professional environment.
        </p>
        <p className="text-gray-700 leading-relaxed mt-4">
          I have completed multiple projects, including an E-commerce application
          and a Real Estate platform, which helped me understand real-world problem solving,
          REST APIs, authentication, and database management.
        </p>
        <p className="text-gray-700 leading-relaxed mt-4">
          My goal is to become a full-stack developer where I can contribute to impactful projects,
          collaborate with teams, and continuously upgrade my skills in modern web technologies.
        </p>
      </section>

      {/* Skills */}
      <section id="skills" className="bg-gray-200 py-16">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-3xl font-bold mb-6">Skills</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {["HTML", "CSS", "JavaScript", "React", "Node.js", "MongoDB", "Git", "Tailwind CSS"].map(skill => (
              <div key={skill} className="p-4 bg-white shadow rounded-lg text-center">
                {skill}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="max-w-4xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold mb-6">Projects</h2>
        <p className="text-gray-700 leading-relaxed">
          Here are some of the projects I’ve worked on that showcase my skills in
          frontend and backend development. Each project helped me strengthen my
          understanding of real-world problem solving, clean code practices, and
          user-friendly design.
        </p>
        <p className="text-gray-700 leading-relaxed mb-8">
          These projects gave me hands-on experience with the *MERN stack*, REST APIs,
          authentication, database design, and deployment. I continue to build side
          projects to improve my skills and stay updated with modern technologies.
        </p>


        <div className="grid gap-6 md:grid-cols-2">
          <div className="p-4 bg-white shadow-lg rounded-lg">
            <h3 className="font-semibold text-xl">🛒 E-commerce Website</h3>
            <p className="text-gray-600 mt-2">
              A full-stack MERN e-commerce app with user authentication, product listing,
              shopping cart, and payment integration. Built with React, Node.js, Express, and MongoDB.
            </p>
            <a href="https://github.com/vslondhe1302/e-commerce" className="text-blue-600 mt-3 block">View Code</a>
          </div>
          <div className="p-4 bg-white shadow-lg rounded-lg">
            <h3 className="font-semibold text-xl">🏠 Real Estate Platform</h3>
            <p className="text-gray-600 mt-2">
              A property listing web app with advanced search, filters, and responsive
              design using Next.js and MongoDB. Implemented authentication and
              image upload with Cloudinary.
            </p>
            <a href="https://github.com/vslondhe1302/real-estate" className="text-blue-600 mt-3 block">View Code</a>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="bg-gray-900 text-white py-16 text-center">
        <h2 className="text-3xl font-bold mb-6">Contact Me</h2>
        <div className="lg:flex justify-between max-w-4xl mx-auto flex-wrap">
          <p>Email: <a href="mailto:vinodlondhe098@gmail.com" target="_blank" className="text-blue-400">vinodlondhe098@gmail.com</a></p>
          <p className="mt-2">LinkedIn: <a href="https://linkedin.com/in/vinodlondhe" target="_blank" className="text-blue-400">linkedin.com/in/vinodlondhe</a></p>
          <p className="mt-2">GitHub: <a href="https://github.com/vslondhe1302" target="_blank" className="text-blue-400">github.com/vslondhe1302</a></p>
          <p className="mt-2">WhatsApp: <a href="https://api.whatsapp.com/send?phone=9637383487" target="_blank" className="text-blue-400">Chat with me on WhatsApp</a>
          </p>

        </div>
      </section>

      {showUpBtn && (
        <div className={`fixed bottom-[40px] right-[40px] group`}>
        <button onClick={scrollToTop} className="w-[45px] h-[45px] rounded-full flex justify-center items-center bg-blue-400 shadow-2xl text-white ">
          <FaAngleDoubleUp className="group-hover:animate-wiggle"/>
        </button>
      </div>
      )
      }

      {/* Footer */}
      <footer className="bg-gray-800 text-gray-400 lg:text-[16px] text-[14px] text-center py-4">
        © {new Date().getFullYear()} Vinod Londhe. All rights reserved.
      </footer>
    </div>
  )
}