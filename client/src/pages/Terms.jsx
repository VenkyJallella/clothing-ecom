import React from 'react';

const Terms = () => {
    return (
        <div className="container" style={{ padding: '4rem 1rem' }}>
            <h2 className="section-title">Terms & Conditions</h2>
            <div className="card" style={{ padding: '2rem', lineHeight: '1.8' }}>
                <p><strong>1. Introduction</strong></p>
                <p>Welcome to Gentleman's Attire. By accessing our website, you agree to these terms and conditions.</p>

                <p><strong>2. Orders</strong></p>
                <p>All orders are subject to availability and confirmation of the order price.</p>

                <p><strong>3. Pricing</strong></p>
                <p>Prices for our products are subject to change without notice.</p>

                <p><strong>4. Returns</strong></p>
                <p>We accept returns within 30 days of purchase, provided the items are unworn and in original condition.</p>
            </div>
        </div>
    );
};

export default Terms;
