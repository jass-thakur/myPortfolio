import { useRef } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { Mail, Heart, ArrowUp, Code2 } from "lucide-react";
import { useTheme } from "../../context/ThemeContext";
import { FiGithub, FiLinkedin, FiTwitter } from "react-icons/fi";
import { containerVariants, itemVariants } from "../../utils/helper";

const Footer = () => {
  const { isDarkMode } = useTheme();
  const footerRef = useRef(null);
  const isInView = useInView(footerRef, { once: true, margin: "-50px" });

  const { scrollYProgress } = useScroll();
  const scrollY = useTransform(scrollYProgress, [0, 1], [0, -50]);

  const socialLinks = [
    {
      name: "GitHub",
      icon: FiGithub,
      url: "https://github.com/jass-thakur",
      color: "hover:text-slate-400",
    },
    {
      name: "LinkedIn",
      icon: FiLinkedin,
      url: "https://www.linkedin.com/in/jayeshthakur27/",
      color: "hover:text-yellow-500",
    },
    {
      name: "Twitter",
      icon: FiTwitter,
      url: "https://twitter.com",
      color: "hover:text-yellow-500",
    },
    {
      name: "Email",
      icon: Mail,
      url: "mailto:jayeshthakur75666@gmail.com",
      color: "hover:text-green-400",
    },
  ];
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  // Animated Gradient Line Component
  const AnimateGradientLine = () => (
    <div className="absolute top-0 left-0 w-full h-px overflow-hidden">
      <motion.div
        className={`h-px bg-gradient-to-r ${
          isDarkMode
            ? "from-transparent via-yellow-500 to-transparent"
            : "from-transparent via-yellow-600 to-transparent"
        }`}
        initial={{ width: "0%", opacity: 0 }}
        animate={isInView ? { width: "100%", opacity: 1 } : {}}
        transition={{ duration: 1.5, ease: "easeInOut" }}
      />
      <motion.div
        className={`absolute top-0 h-px w-32 bg-gradient-to-r ${
          isDarkMode
            ? "from-yellow-400 via-yellow-500 to-yellow-400"
            : "from-yellow-500 via-yellow-600 to-yellow-500"
        } blur-sm`}
        animate={{
          x: ["-50%", "calc(100vw + 50%)"],
        }}
        transition={{
          x: {
            repeat: Infinity,
            repeatType: "loop",
            duration: 6,
            ease: "linear",
            delay: 1,
          },
        }}
      />
    </div>
  );

  return (
    <footer
      ref={footerRef}
      className={`relative ${
        isDarkMode ? "bg-slate-900 text-white" : "bg-white text-slate-900"
      } overflow-hidden`}
    >
      {/*Animated Wave/Gradient Line */}
      <AnimateGradientLine />

      {/*Background Elements */}
      <motion.div
        style={{ y: scrollY }}
        className="absolute inset-0 overflow-hidden pointer-events-none"
      >
        <div
          className={`absolute bottom-10 left-1/4 w-64 h-64 rounded-full blur-3xl opacity-3 ${
            isDarkMode ? "bg-yellow-500" : "bg-yellow-400"
          }`}
        />
        <div
          className={`absolute top-10 right-1/3 w-48 h-48 rounded-full blur-3xl opacity-3 ${
            isDarkMode ? "bg-purple-500" : "bg-purple-400"
          }`}
        />
      </motion.div>
      <div className="relative z-10 px-6 py-16">
        <div className="max-w-6xl mx-auto">
          {/*Main Footer Content */}
          <motion.div
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            variants={containerVariants}
            className="text-center space-y-8"
          >
            {/*Logo/Brand */}
            <motion.div variants={itemVariants} className="space-y-4">
              <motion.div
                className="inline-flex items-center space-x-2 text-2xl font-medium"
                whileHover={{ scale: 1.0 }}
                transition={{ type: "spring", stiffness: 400 }}
              >
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{
                    duration: 20,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  className="text-yellow-500"
                >
                  <Code2 size={20} />
                </motion.div>
                <span>Jayesh Thakur</span>
              </motion.div>
              <motion.p
                variants={itemVariants}
                className={`text-sm ${
                  isDarkMode ? "text-slate-400" : "text-slate-600"
                } max-w-md mx-auto`}
              >
                Crafting digital experiences with passion, precision, and a
                touch of magic.
              </motion.p>
            </motion.div>

            {/*Social Links */}
            <motion.div
              variants={itemVariants}
              className="flex justify-center space-x-6"
            >
              {socialLinks.map((social, index) => (
                <motion.a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`p-3 rounded-full transition-all duration-300 ${
                    isDarkMode
                      ? "bg-slate-800/50 hover:bg-slate-700/50 hover:shadow-lg hover:shadow-yellow-500/20"
                      : "bg-slate-100/50 hover:bg-slate-200/50 hover:shadow-lg hover:shadow-yellow-500/20"
                  } ${social.color} backdrop-blur-sm`}
                  whileHover={{
                    scale: 1.1,
                    y: -2,
                    rotate: [0, -5, 5, 0],
                  }}
                  whileTap={{ scale: 0.95 }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{
                    delay: index * 0.1 + 0.5,
                    type: "spring",
                    stiffness: 300,
                  }}
                >
                  <social.icon size={20} />
                </motion.a>
              ))}
            </motion.div>

            {/*Divider */}
            <motion.div
              variants={itemVariants}
              className="flex items-center justify-center space-x-4"
            >
              <div
                className={`h-px w-16 ${
                  isDarkMode ? "bg-slate-700" : "bg-slate-300"
                }`}
              />
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="text-red-500"
              >
                <Heart size={16} fill="currentColor" />
              </motion.div>
              <div
                className={`h-px w-16 ${
                  isDarkMode ? "bg-slate-700" : "bg-slate-300"
                }`}
              />
            </motion.div>
            {/*Copyright */}
            <motion.div variants={itemVariants} className="space-y-2">
              <p
                className={`text-sm ${
                  isDarkMode ? "text-slate-500" : "text-slate-600"
                }`}
              >
                © {new Date().getFullYear()} Jayesh Thakur. All rights reserved.
              </p>
              <p
                className={`text-xs ${
                  isDarkMode ? "text-slate-600" : "text-slate-500"
                }`}
              >
                Built with React & Framer Motion - Designed with care
              </p>
            </motion.div>

            {/*Back to top Button */}
            <motion.div variants={itemVariants}>
              <motion.button
                onClick={scrollToTop}
                className={`inline-flex items-center space-x-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  isDarkMode
                    ? "bg-slate-800/50 hover:bg-slate-700/50 text-slate-400 hover:text-yellow-500"
                    : "bg-slate-100/50 hover:bg-slate-200/50 text-slate-600 hover:text-yellow-600"
                } backdrop-blur-sm border ${
                  isDarkMode ? "border-slate-700 hover:border-yellow-500/30" : "border-slate-300 hover:border-yellow-500/30"
                }`}
                whileHover={{
                  y: -2,
                  scale: 1.05,
                  boxShadow: isDarkMode
                    ? "0 10px 25px rgba(234,179,8,0.2)"
                    : "0 10px 25px rgba(234,179,8,0.15)",
                }}
                whileTap={{ scale: 0.95 }}
              >
                <ArrowUp size={16} />
                <span>Back to top</span>
              </motion.button>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
