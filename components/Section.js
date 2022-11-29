const Section = ({ children, naslov, id }) => {
  return (
    <section className="my-1 max-w-7xl mx-auto px-4 py-6 scroll-mt-5" id={id} >
      <h2 className="text-red-700 uppercase text-md my-4 md:text-lg font-semibold">
        {naslov}
      </h2>

      {children}
    </section>
  );
};

export default Section;
