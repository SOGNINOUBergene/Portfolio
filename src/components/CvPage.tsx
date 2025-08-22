

const CvPage = () => {
  return (
    <div className="p-10">
      <h1 className="text-2xl font-bold mb-4">Mon CV</h1>
      <embed
        src="/cv.pdf"  // <-- ici le chemin vers ton PDF dans public
        type="application/pdf"
        width="100%"
        height="600px"
      />
    </div>
  );
};

export default CvPage;
