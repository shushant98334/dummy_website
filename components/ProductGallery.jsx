const { useState } = React;

window.ProductGallery = function ProductGallery({ images }) {
  const [activeImage, setActiveImage] = useState(images[0]);

  return (
    <div>
      <img src={activeImage} alt="Product preview" className="h-[420px] w-full rounded-3xl border border-white/10 object-cover" />
      <div className="mt-4 grid grid-cols-3 gap-3">
        {images.map((image) => (
          <button key={image} type="button" onClick={() => setActiveImage(image)} className={`overflow-hidden rounded-2xl border ${activeImage === image ? "border-cyan-400" : "border-white/10"}`}>
            <img src={image} alt="Thumbnail" className="h-24 w-full object-cover" />
          </button>
        ))}
      </div>
    </div>
  );
};
