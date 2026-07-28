import Image from "./components/Image.jsx";
import Ben10 from "./assets/ben10.jpg";
import dexter from "./assets/dexter.jpg";
import popeye from "./assets/popeye.webp";
import pinkpanther from "./assets/pinkpanther.jpg";

function App() {
  return (
    <main className="app">
      <section className="hero">
        <h1>My Favorite's Cartoon</h1>
        <p>
          Not all include but are some of my favorite cartoons that I used to watch when I was a kid.
        </p>
      </section>

      <section className="gallery">
        <div className="card">
          <Image source={Ben10} width="150" altText="Ben 10" />
          <h2>Ben 10</h2>
        </div>

        <div className="card">
          <Image source={dexter} width="250" altText="Dexter" />
          <h2>Dexter</h2>
        </div>

        <div className="card">
          <Image source={popeye} width="250" altText="Popeye" />
          <h2>Popeye</h2>
        </div>

        <div className="card">
          <Image source={pinkpanther} width="100" altText="Pink Panther" />
          <h2>Pink Panther</h2>
        </div>
      </section>
    </main>
  );
}

export default App;
