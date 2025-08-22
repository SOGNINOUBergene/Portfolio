import { useEffect, useState } from "react";
import { Mail } from "lucide-react";
import img from "../assets/maphoto.jpg";
import { useTranslation } from "react-i18next";

/** Effet machine à écrire en boucle (tape → pause → efface → pause → recommence) */
function TypewriterLoop({
  text,
  typeSpeed = 70,     // ms par caractère (écriture)
  deleteSpeed = 40,   // ms par caractère (effacement)
  pause = 1200,       // pause aux extrémités
  className = "",
}: {
  text: string;
  typeSpeed?: number;
  deleteSpeed?: number;
  pause?: number;
  className?: string;
}) {
  const [i, setI] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  // Repartir de zéro si le texte de traduction change
  useEffect(() => {
    setI(0);
    setIsDeleting(false);
  }, [text]);

  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout>;

    if (!isDeleting && i < text.length) {
      timeout = setTimeout(() => setI(i + 1), typeSpeed);
    } else if (!isDeleting && i === text.length) {
      timeout = setTimeout(() => setIsDeleting(true), pause);
    } else if (isDeleting && i > 0) {
      timeout = setTimeout(() => setI(i - 1), deleteSpeed);
    } else if (isDeleting && i === 0) {
      timeout = setTimeout(() => setIsDeleting(false), pause);
    }

    return () => clearTimeout(timeout);
  }, [i, isDeleting, text, typeSpeed, deleteSpeed, pause]);

  const shown = text.slice(0, i);

  return (
    <span className={`whitespace-nowrap ${className}`}>
      {shown}
      <span
        className="inline-block align-[-0.15em] w-[2px] h-[1em] ml-1 bg-current animate-pulse"
        aria-hidden
      />
    </span>
  );
}

export default function Home() {
  const { t } = useTranslation();

  return (
    <section
      className="flex flex-col-reverse md:flex-row justify-center items-center md:my-32 my-10 text-center md:text-left"
      id="Home"
    >
      {/* Texte (on garde ta marge 20px sur mobile) */}
      <div className="flex flex-col space-y-4 pl-5 md:pl-0">
        {/* Titre + nom (identique à ton design d’origine) */}
        <h1 className="text-2xl md:text-3xl font-bold opacity-0 animate-slideBottom animation-delay-200">
          {t("hello")} <br />
          {t("intro_name")}{" "}
          <span className="text-accent">Bergene SOGNINOU</span>
          {/* 3e ligne : rôle avec effet machine à écrire en boucle */}
          <span className="block mt-1 text-lg md:text-xl font-semibold">
            <TypewriterLoop text={t("role_fullstack", "Dev Web Fullstack")} />
          </span>
        </h1>

        {/* Paragraphe (inchangé) */}
        <p className="text-md opacity-0 animate-slideTop animation-delay-200">
          {t("about_me")}
        </p>

        {/* Bouton (inchangé) */}
        <a
          href="https://wa.me/TON_NUMERO_DE_TELEPHONE"
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-accent md:w-fit flex items-center opacity-0 animate-slideRight animation-delay-500"
        >
          <Mail className="w-5 h-5 mr-2" />
          {t("contact_me")}
        </a>
      </div>

      {/* Image + blob (on garde ta forme et tes classes exactes) */}
     <div className="md:ml-60 opacity-0 animate-slideLeft animation-delay-500">
  <div className="relative inline-block">
    <img
      src={img}
      alt="Bergene Sogninou"
      className="w-96 h-96 object-cover border-8 border-accent shadow-xl"
      style={{ borderRadius: "30% 70% 70% 30% / 30% 30% 70% 70% "}}
    />
  </div>
</div>

    </section>
  );
}
