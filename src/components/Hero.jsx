export default function Hero() {
  return (
    <section className="hero">
      <div className="overlay">
        <h1>Sathish & Gomathi</h1>
        <p>We are getting married</p>
        <button
          onClick={() =>
            document
              .getElementById("events")
              .scrollIntoView({ behavior: "smooth" })
          }
        >
          View Events
        </button>
      </div>
    </section>
  );
}