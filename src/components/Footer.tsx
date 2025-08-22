import { Container, Facebook, Linkedin, Github } from "lucide-react";
import { useTranslation } from "react-i18next";

const Footer = () => {
    const { t } = useTranslation();

    return (
        <footer className="footer footer-horizontal footer-center p-10">
            <aside className="text-center">
                <Container className="w-10 h-10 mx-auto mb-2" />
                <p className="font-bold">
                    <span>{t("footer_name").charAt(0)}</span>
                    <span className="text-accent">{t("footer_name").slice(1)}</span>
                </p>
                <p>
                    © {new Date().getFullYear()} - {t("footer_copyright")}
                </p>
            </aside>
            <nav>
                <div className="grid grid-flow-col gap-4">
                    <a
                        href="https://www.linkedin.com/in/dimitrie-bergene-sogninou-811252267"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        <Linkedin className="w-6 h-6 text-current hover:text-accent transition-colors" />
                    </a>
                    <a
                        href="https://facebook.com"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        <Facebook className="w-6 h-6 text-current hover:text-accent transition-colors" />
                    </a>
                    <a
                        href="https://github.com/SOGNINOUBergene"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        <Github className="w-6 h-6 text-current hover:text-accent transition-colors" />
                    </a>
                </div>
            </nav>
        </footer>
    );
};

export default Footer;
