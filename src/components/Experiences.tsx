import { FaHtml5, FaCss3Alt, FaJsSquare, FaReact } from "react-icons/fa";
import { SiPhp } from "react-icons/si";
import { MdDesignServices } from "react-icons/md";
import Title from "./title";
import { useTranslation } from "react-i18next";

export default function Competences() {
  const { t } = useTranslation();

  const skills = [
    { name: t("skill_html"), level: "95%", icon: <FaHtml5 className="text-orange-500 w-5 h-5" /> },
    { name: t("skill_css"), level: "85%", icon: <FaCss3Alt className="text-blue-500 w-5 h-5" /> },
    { name: t("skill_js"), level: "65%", icon: <FaJsSquare className="text-yellow-400 w-5 h-5" /> },
    { name: "React", level: "85%", icon: <FaReact className="text-blue-400 w-5 h-5" /> },
    { name: "PHP", level: "85%", icon: <SiPhp className="text-purple-700 w-5 h-5" /> },
    { name: t("skill_ui"), level: "85%", icon: <MdDesignServices className="text-purple-500 w-5 h-5" /> },
  ];

  const mid = Math.ceil(skills.length / 2);
  const leftSkills = skills.slice(0, mid);
  const rightSkills = skills.slice(mid);

  return (
    <section className="py-16 px-6 md:px-20 bg-base-200" id="competences">
      <Title title={t("competences_title")} />

      <div className="flex flex-col md:flex-row gap-10 items-start">
        {/* Partie gauche */}
        <div className="flex-1">
          {leftSkills.map((skill, index) => (
            <div key={index} className="mb-4">
              <div className="flex justify-between items-center mb-1">
                <div className="flex items-center gap-2 font-medium">
                  {skill.icon}
                  <span>{skill.name}</span>
                </div>
                <span className="text-gray-700">{skill.level}</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-blue-500 h-2 rounded-full"
                  style={{ width: skill.level }}
                ></div>
              </div>
            </div>
          ))}
        </div>

        {/* Partie droite */}
        <div className="flex-1">
          {rightSkills.map((skill, index) => (
            <div key={index} className="mb-4">
              <div className="flex justify-between items-center mb-1">
                <div className="flex items-center gap-2 font-medium">
                  {skill.icon}
                  <span>{skill.name}</span>
                </div>
                <span className="text-gray-700">{skill.level}</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-blue-500 h-2 rounded-full"
                  style={{ width: skill.level }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
