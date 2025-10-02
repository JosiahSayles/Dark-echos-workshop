import "./Details.css";

function Details({ selectedEpisode }) {
  return (
    <section className="details">
      <h3>Episode {selectedEpisode?.id}</h3>
      <h4>{selectedEpisode?.title}</h4>
      <p>{selectedEpisode?.description}</p>
      <button>Watch Now</button>
    </section>
  );
}

export default Details;
