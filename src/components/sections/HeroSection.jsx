import { motion, useScroll, useTransform } from "framer-motion";

import { ArrowDown, Mail, Target } from "lucide-react";
import { FiGithub, FiLinkedin } from "react-icons/fi";
import { useTheme } from "../../context/ThemeContext";

import PROFILE_PIC from "../../assets/images/profile-img.png";
import { containerVariants, itemVariants } from "../../utils/helper";

const HeroSection = () => {
  const { isDarkMode } = useTheme();
  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 500], [0, -100]);
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const textVariants = {
    hidden: {
      y: 20,
      opacity: 0,
    },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };
  const imageVariants = {
    hidden: { x: 50, opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
      transition: {
        duration: 1,
        ease: "easeOut",
        delay: 0.5,
      },
    },
  };
  return (
    <div
      className={`min-h-screen transition-all duration-500 ${
        isDarkMode ? "bg-slate-950 text-white" : "bg-slate-50 text-slate-900"
      }`}
    >
      {/*Hero Section*/}
      <motion.section
        id="home"
        style={{ y: heroY }}
        className="min-h-screen flex items-center justify-center relative px-6 pt-10"
      >
        <div className="absolute insert-0 overflow-hidden">
          <motion.div
            animate={{
              scale: [1, 1.1, 1],
              rotate: [0, 100, 300],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "linear",
            }}
            className={`absolute top-20 right-20 w-64 h-64 rounded-full blur-3xl opacity-10 ${
              isDarkMode ? "bg-yellow-500" : "bg-yellow-400"
            }`}
          />
          <motion.div
            animate={{
              scale: [1.1, 1, 1.1],
              rotate: [360, 180, 0],
            }}
            transition={{
              duration: 25,
              repeat: Infinity,
              ease: "linear",
            }}
            className={`absolute bottom-20 left-20 w-48 h-48 rounded-full blur-3xl opacity-10 ${
              isDarkMode ? "bg-purple-500" : "bg-purple-400"
            }`}
          />
        </div>
        <div className="max-w-7xl mx-auto w-full z-10 mt-20">
          {/*Mobile Layout- Centered */}
          <div className="block lg:hidden">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={containerVariants}
              className="text-center"
            >
              {/* Profile Image - Mobile */}
              <motion.div variants={imageVariants} className="">
                <div className="w-32 h-32 mx-auto relative">
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    className={`w-full h-32 rounded-2xl overflow-hidden border-4 ${
                      isDarkMode ? "border-slate-800" : "border-slate-300"
                    } shadow-2xl`}
                  >
                    <img
                      src={PROFILE_PIC}
                      alt="Profile"
                      className="w-full h-full object-cover"
                    />
                  </motion.div>
                  {/*Decorative ring*/}
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{
                      duration: 20,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                    className="absolute -inset-2 rounded-2xl border border-yellow-500/20"
                  />
                </div>
              </motion.div>
              {/*Content-Mobile */}
              <motion.div
                variants={textVariants}
                className={`text-sm uppercase tracking-widest ${
                  isDarkMode ? "text-slate-500" : "text-slate-600"
                } mb-4`}
              >
                Full Stack Developer
              </motion.div>
              <motion.h1
                variants={itemVariants}
                className="text-3xl md:text-5xl font-light mb-6 leading-tight"
              >
                <span
                  className={`${isDarkMode ? "text-white" : "text-slate-900"}`}
                >
                  Crafting
                </span>
                <span className="text-yellow-500 font-medium ml-2">
                  Innovative
                </span>
                <br />
                <span className={isDarkMode ? "text-white" : "text-slate-900"}>
                  Digital Solutions
                </span>
              </motion.h1>
              <motion.p
                variants={itemVariants}
                className={`text-base md:text-lg ${
                  isDarkMode ? "text-slate-400" : "text-slate-600"
                } mb-8 max-2-xl mx-auto font-light leading-relaxed`}
              >
                I craft beautiful, functional web applications with modern
                technologies and thoughtful user experiences.
              </motion.p>

              {/*CTA Button */}
              <motion.div
                variants={itemVariants}
                className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8"
              >
                <motion.button
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => scrollToSection("work")}
                  className="bg-yellow-500 hover:bg-yellow-600 text-white px-8 py-3 rounded-full text-sm uppercase tracking-wider font-medium transition-all duration-300 shadow-lg shadow-yellow-500/25 hover:shadow-xl hover:shadow-yellow-500/40"
                >
                  View Work
                </motion.button>
                <motion.button
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => scrollToSection("contact")}
                  className={`border ${
                    isDarkMode
                      ? "border-slate-700 hover:border-yellow-500/50 hover:text-yellow-500 text-slate-300 hover:bg-yellow-500/5"
                      : "border-slate-300 hover:border-yellow-500/50 hover:text-yellow-600 text-slate-700 hover:bg-yellow-500/5"
                  } px-8 py-3 rounded-full text-sm uppercase tracking-wider font-medium transition-all duration-300 hover:shadow-lg hover:shadow-yellow-500/20`}
                >
                  Get In Touch
                </motion.button>
              </motion.div>
              {/*Social Links - Mobile */}
              <motion.div
                variants={itemVariants}
                className="flex justify-center space-x-6 mb-8"
              >
                {[
                  {
                    icon: FiGithub,
                    href: "https://github.com/jass-thakur",
                    Target: "_blank",
                  },
                  {
                    icon: FiLinkedin,
                    href: "https://www.linkedin.com/in/jayeshthakur27/",
                    Target: "_blank",
                  },
                  { icon: Mail, href: "mailto:jayeshthakur75666@gmail.com" },
                ].map((social, index) => (
                  <motion.a
                    key={index}
                    href={social.href}
                    whileHover={{ y: -3, scale: 1.1 }}
                    className={`p-3 rounded-full transition-colors ${
                      isDarkMode
                        ? "text-slate-400 hover:text-white hover:bg-slate-800"
                        : "text-slate-600 hover:text-slate-900 hover:bg-slate-200"
                    }`}
                  >
                    <social.icon size={20} />
                  </motion.a>
                ))}
              </motion.div>
              {/*Tech Stack - Mobile */}
              <motion.div
                variants={itemVariants}
                className="flex justify-center items-center gap-4 sm:gap-6 text-xs sm:text-sm md:text-base uppercase tracking-widest flex-wrap text-center"
              >
                <span
                  className={isDarkMode ? "text-slate-600" : "text-slate-500"}
                >
                  React
                </span>
                <span
                  className={isDarkMode ? "text-slate-700" : "text-slate-400"}
                >
                  ◼
                </span>
                <span
                  className={isDarkMode ? "text-slate-600" : "text-slate-500"}
                >
                  Node.js
                </span>
                <span
                  className={isDarkMode ? "text-slate-700" : "text-slate-400"}
                >
                  ◼
                </span>
                <span
                  className={isDarkMode ? "text-slate-600" : "text-slate-500"}
                >
                  TypeScript
                </span>
                <span
                  className={isDarkMode ? "text-slate-700" : "text-slate-400"}
                >
                  ◼
                </span>
                <span
                  className={isDarkMode ? "text-slate-600" : "text-slate-500"}
                >
                  MongoDB
                </span>
              </motion.div>
            </motion.div>
          </div>
          {/*Desktop Layout - Split*/}
          <div className="hidden lg:grid lg:grid-cols-2 lg:gap-16 lg:items-center">
            {/*Left Column - Profile Image */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={imageVariants}
              className="flex justify-center lg:justify-start"
            >
              <div className="relative">
                {/*Tech Stack - Desktop */}
                <motion.div
                  variants={itemVariants}
                  className="flex items-center space-x-8 text-xs uppercase tracking-widest absolute -top-16 -right-28"
                >
                  <span
                    className={isDarkMode ? "text-slate-600" : "text-slate-500"}
                  >
                    React
                  </span>
                  <span
                    className={isDarkMode ? "text-slate-700" : "text-slate-400"}
                  >
                    ◼
                  </span>
                  <span
                    className={isDarkMode ? "text-slate-600" : "text-slate-500"}
                  >
                    Node.js
                  </span>
                  <span
                    className={isDarkMode ? "text-slate-700" : "text-slate-400"}
                  >
                    ◼
                  </span>
                  <span
                    className={isDarkMode ? "text-slate-600" : "text-slate-500"}
                  >
                    TypeScript
                  </span>
                  <span
                    className={isDarkMode ? "text-slate-700" : "text-slate-400"}
                  >
                    ◼
                  </span>
                  <span
                    className={isDarkMode ? "text-slate-600" : "text-slate-500"}
                  >
                    MongoDB
                  </span>
                </motion.div>
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className={`w-80 h-96 rounded-3xl overflow-hidden border-4 ${
                    isDarkMode ? "border-slate-800" : "border-slate-300"
                  } shadow-2xl`}
                >
                  <img
                    src={PROFILE_PIC}
                    alt="Profile"
                    className="w-full h-full object-cover"
                  />
                </motion.div>
                {/*Decorative Elements */}
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{
                    duration: 20,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  className="absolute -inset-4 rounded-3xl border border-yellow-500/20"
                />
                <motion.div
                  animate={{ rotate: -360 }}
                  transition={{
                    duration: 30,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  className="absolute -inset-8 rounded-3xl border border-purple-500/10"
                />
              </div>
            </motion.div>

            {/*Right Column - Content */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={containerVariants}
              className="text-left"
            >
              <motion.div
                variants={textVariants}
                className={`text-sm uppercase tracking-widest ${
                  isDarkMode ? "text-slate-500" : "text-slate-600"
                } mb-6`}
              >
                Full Stack Developer
              </motion.div>
              <motion.h1
                variants={itemVariants}
                className="text-5xl xl:text-7xl font-light mb-8 leading-tight"
              >
                <span
                  className={`${isDarkMode ? "text-white" : "text-slate-900"}`}
                >
                  Crafting
                </span>
                <br />
                <span className="text-yellow-500 font-medium">Innovative</span>
                <br />
                <span className={isDarkMode ? "text-white" : "text-slate-900"}>
                  Digital Solutions
                </span>
              </motion.h1>
              <motion.p
                variants={itemVariants}
                className={`text-xl ${
                  isDarkMode ? "text-slate-400" : "text-slate-600"
                } mb-12 font-light leading-relaxed max-w-lg`}
              >
                I craft beautiful, functional web applications with modern
                technologies and thoughtful user experiences.
              </motion.p>

              {/*CTA Buttons - Desktop */}
              <motion.div variants={itemVariants} className="flex gap-6 mb-8">
                <motion.button
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => scrollToSection("work")}
                  className="bg-yellow-500 hover:bg-yellow-600 text-white px-8 py-4 rounded-full text-sm uppercase tracking-wider font-medium transition-all duration-300 shadow-lg shadow-yellow-500/25 hover:shadow-xl hover:shadow-yellow-500/40"
                >
                  View Work
                </motion.button>
                <motion.button
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => scrollToSection("contact")}
                  className={`border ${
                    isDarkMode
                      ? "border-slate-700 hover:border-yellow-500/50 hover:text-yellow-500 text-slate-300 hover:bg-yellow-500/5"
                      : "border-slate-300 hover:border-yellow-500/50 hover:text-yellow-600 text-slate-700 hover:bg-yellow-500/5"
                  } px-8 py-4 rounded-full text-sm uppercase tracking-wider font-medium transition-all duration-300 hover:shadow-lg hover:shadow-yellow-500/20`}
                >
                  Get in Touch
                </motion.button>
              </motion.div>
              {/* Social Links - Desktop */}
              <motion.div
                variants={itemVariants}
                className="flex space-x-6 mb-12"
              >
                {[
                  {
                    icon: FiGithub,
                    href: "https://github.com/jass-thakur",
                    target: "_blank",
                    rel: "noopener noreferrer",
                  },
                  {
                    icon: FiLinkedin,
                    href: "https://www.linkedin.com/in/jayeshthakur27/",
                    target: "_blank",
                    rel: "noopener noreferrer",
                  },
                  {
                    icon: Mail,
                    href: "mailto:jayeshthakur75666@gmail.com",
                    target: "_blank",
                    rel: "noopener noreferrer",
                  },
                ].map((social, index) => (
                  <motion.a
                    key={index}
                    href={social.href}
                    whileHover={{ y: -3, scale: 1.1 }}
                    className={`p-3 rounded-full transition-colors ${
                      isDarkMode
                        ? "text-slate-400 hover:text-white hover:bg-slate-800"
                        : "text-slate-600 hover:text-slate-900 hover:bg-slate-200"
                    }`}
                  >
                    <social.icon size={20} />
                  </motion.a>
                ))}
              </motion.div>
            </motion.div>
          </div>
        </div>
        {/*Scroll Indicator */}
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <ArrowDown
            size={20}
            className={isDarkMode ? "text-slate-600" : "text-slate-400"}
          />
        </motion.div>
      </motion.section>
    </div>
  );
};

export default HeroSection;
