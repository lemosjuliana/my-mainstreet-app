import { Link } from 'react-router-dom';
import '../App.css'; 

// Just a placeholder page to inform users that some parts of the website are still under development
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
