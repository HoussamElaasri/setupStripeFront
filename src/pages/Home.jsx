import { useState } from 'react';
import axios from 'axios';
import { CreditCard, Rocket } from 'lucide-react';

function Home() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handlePayment = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await axios.post('http://localhost:8000/api/checkout', {
        email
      });
      
      // Redirect to Stripe checkout
      if (response.data && response.data.url) {
        window.location.href = response.data.url;
      } else {
        setError('Failed to initiate checkout. No URL returned.');
      }
    } catch (err) {
      console.error(err);
      setError('Something went wrong during checkout. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <div className="card">
        <div className="card-header">
          <div className="icon-badge">
            <Rocket size={32} color="#6366f1" />
          </div>
          <h1>Premium Subscription</h1>
          <p>Get access to all premium features forever.</p>
        </div>

        <form onSubmit={handlePayment} className="checkout-form">
          <div className="input-group">
            <label htmlFor="email">Email Address</label>
            <input 
              type="email" 
              id="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com" 
              required 
            />
          </div>
          
          {error && <div className="error-message">{error}</div>}

          <div className="price-tag">
            <span className="currency">$</span>
            <span className="amount">15.00</span>
          </div>

          <button type="submit" className="pay-btn" disabled={loading || !email}>
            {loading ? (
              <span className="loader">Processing...</span>
            ) : (
              <>
                <CreditCard size={20} />
                Pay Now
              </>
            )}
          </button>
        </form>

        <div className="test-card-info">
          <p><strong>Test Mode Active:</strong> Use the card below to test</p>
          <code>4242 4242 4242 4242</code>
          <p>(Any expiry date / Any CVC)</p>
        </div>
      </div>
    </div>
  );
}

export default Home;
