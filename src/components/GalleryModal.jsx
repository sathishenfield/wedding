export default function GalleryModal({ image, onClose }) {
  if (!image) return null;

  return (
    <div className="modal" onClick={onClose}>
      <img src={image} alt="Preview" />
    </div>
  );
}