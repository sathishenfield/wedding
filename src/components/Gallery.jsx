import { useState } from "react";
import GalleryModal from "./GalleryModal";

const images = [
  "https://images.unsplash.com/photo-1529634899874-2c7f40e8e5c9",
  "https://images.unsplash.com/photo-1519741497674-611481863552",
  "https://images.unsplash.com/photo-1523437237164-d442d57cc3c9"
];

export default function Gallery() {
  const [selected, setSelected] = useState(null);

  return (
    <section id="gallery" className="gallery">
      <h2>Memories</h2>

      <div className="grid">
        {images.map((img, i) => (
          <img key={i} src={img} onClick={() => setSelected(img)} />
        ))}
      </div>

      <GalleryModal image={selected} onClose={() => setSelected(null)} />
    </section>
  );
}