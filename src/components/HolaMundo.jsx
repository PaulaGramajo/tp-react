const HolaMundo = ({mensaje}) => {
  return (
    <section className="container">
      <div className="py-5">
          <h1 className="text-center">Hello {mensaje}!</h1>
      </div>
    </section>
  );
};

export default HolaMundo;
