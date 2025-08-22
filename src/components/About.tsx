import Title from "./title";
import img from "../assets/maphoto.jpg"; // Your current photo
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";

const About = () => {
  const { t } = useTranslation();

  return (
    <div className="bg-base-300 p-10 mb-10 md:mb-32" id="About">
      <Title title={t("about_title")} />
      <div className="md:h-screen flex flex-col md:flex-row items-center md:items-start justify-center md:justify-between mt-6 md:mt-12 gap-10">

        {/* Image */}
        <div className="w-full md:w-1/3 flex justify-center md:justify-start">
          <img
            src={img}
            alt={t("about_name")}
            className="w-80 h-80 object-cover rounded-xl shadow-lg"
          />
        </div>

        {/* Texte + bouton */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="md:w-2/3 space-y-6 text-center md:text-left"
        >
          <h1 className="text-3xl md:text-4xl font-bold">
            {t("about_name")}
          </h1>
          <p className="text-base md:text-lg leading-relaxed">
            {t("about_description")}
          </p>

          {/* Bouton CV */}
          <div className="flex flex-col md:flex-row gap-4 justify-center md:justify-start">
            <a
              href="/cv.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 bg-accent text-white font-semibold rounded-lg shadow-md hover:bg-accent-dark transition"
            >
              {t("view_cv")}
            </a>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default About;
