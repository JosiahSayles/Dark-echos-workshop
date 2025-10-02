import { useState } from "react";
import Episode from "./components/Episodes/Episode";
import Details from "./components/Details/Details";
import { episodeList } from "./data";
function App() {
  const [selectedEpisode, setSelectedEpisode] = useState(null);
  return (
    <>
      <header>
        <h1> Dark Echoes </h1>
      </header>

      <main>
        <Episode
          episodeData={episodeList}
          setSelectedEpisode={setSelectedEpisode}
        />
        {!selectedEpisode && <p>Please select an episode to view details.</p>}
        <Details selectedEpisode={selectedEpisode} />
      </main>
    </>
  );
}

export default App;
