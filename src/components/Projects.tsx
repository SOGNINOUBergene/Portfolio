import { motion } from 'framer-motion';
import img1 from '../assets/projects/jeu.png';
import img2 from '../assets/projects/santebienetre.png';
import img3 from '../assets/projects/soudure.png';
import Title from './title';
import { useTranslation } from 'react-i18next';

const Projects = () => {
    const { t } = useTranslation();

    const projects = [
        {
            id: 1,
            title: t("project_ecommerce"),
            image: img1,
            link: 'https://endearing-maamoul-3378d2.netlify.app/',
        },
        {
            id: 2,
            title: t("project_sante"),
            image: img2,
            link: 'https://playful-paletas-8b860f.netlify.app/',
        },
        {
            id: 3,
            title: t("project_location"),
            image: img3,
            link: 'https://incomparable-valkyrie-92fdb0.netlify.app/',
        },
    ];

    const containerVariants = {
        hidden: {},
        visible: {
            transition: {
                staggerChildren: 0.3,
            },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
    };

    return (
        <div id="Projects">
            <Title title={t("projects_title")} />
            <motion.div
                className="grid md:grid-cols-3 gap-4"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
            >
                {projects.map((project) => (
                    <motion.div
                        key={project.id}
                        className="bg-base-300 p-2 h-fit rounded-xl shadow-lg cursor-pointer overflow-hidden"
                        variants={itemVariants}
                        onClick={() => window.open(project.link, '_blank')}
                    >
                        <img
                            src={project.image}
                            alt={project.title}
                            className="w-full rounded-xl h-56 object-cover hover:scale-105 transition-transform duration-300"
                        />
                        {/* <h3 className="mt-2 text-center font-medium">{project.title}</h3> */}
                        {/* Ligne supprimée pour ne plus afficher le titre */}
                    </motion.div>
                ))}
            </motion.div>
        </div>
    );
};

export default Projects;
