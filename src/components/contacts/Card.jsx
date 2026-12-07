export default function Card(props) {
  return (
    <div className="social-card">
      <svg className="icon" role="presentation" aria-hidden="true">
        <use href="/icons.svg#social-icon"></use>
      </svg>
      <p>
        {props.firstName} {props.lastName}
      </p>
      <p>{props.title}</p>
      {props.age != null && <p>{props.age}</p>}
    </div>
  );
}
