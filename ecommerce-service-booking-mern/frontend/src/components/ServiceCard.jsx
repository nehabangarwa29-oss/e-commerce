import { CalendarDays } from "lucide-react";
import { Link } from "react-router-dom";

export default function ServiceCard({ service }) {
  return (
    <article className="product-card">
      <img src={service.image || "https://via.placeholder.com/600x400"} alt={service.name} />
      <div className="card-body">
        <span className="tag">{service.category}</span>
        <h3>{service.name}</h3>
        <p>{service.description}</p>
        <div className="price-row">
          <div>
            <strong>₹{service.price}</strong>
            <small>{service.durationMinutes} min</small>
          </div>
          <Link className="card-button" to={`/book-service/${service._id}`}>
            <CalendarDays size={17} />
            Book
          </Link>
        </div>
      </div>
    </article>
  );
}
