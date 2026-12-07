import './componentCard.css';

export default function ComponentCard({ title, description, image, className }) {
  return (
    <div className={className}>
      <div className="card c-card h-100">
        <div className="card-body d-flex flex-column align-items-center">
          <h3 className="card-title">{title}</h3>
          <p className="card-text">{description}</p>
          <img className="mt-auto" src={image} alt="" />
        </div>
      </div>
    </div>
  );
}
