import { Link } from 'react-router-dom';
import { XCircle } from 'lucide-react';

function Cancel() {
  return (
    <div className="container">
      <div className="card cancel-card">
        <XCircle size={64} color="#ef4444" />
        <h1>Payment Cancelled</h1>
        <p>Your payment was cancelled and your card was not charged.</p>
        <Link to="/" className="btn-secondary">Try Again</Link>
      </div>
    </div>
  );
}

export default Cancel;
