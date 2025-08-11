import { Link } from 'react-router-dom';
import '../App.css'; 

export default function Placeholder() {
  return (
    <div className="under-development">
      <h1>Oops...</h1>
      <p>We’re working hard to bring you this feature. Please check back soon!</p>
      
      <Link to="/">
        <button className="home-button">Go to Home</button>
      </Link>
    </div>
  );
}
