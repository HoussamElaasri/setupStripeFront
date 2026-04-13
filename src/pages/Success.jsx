import { Link } from 'react-router-dom';
import { CheckCircle } from 'lucide-react';

function Success() {
  return (
    <div className="container">
      <div className="card success-card">
        <CheckCircle size={64} color="#10b981" />
        <h1>Payment Successful!</h1>
        <p>Thank you for your purchase. Your premium subscription is now active.</p>
        <Link to="/" className="btn-secondary">Return Home</Link>
      </div>
    </div>
  );
}

export default Success;
