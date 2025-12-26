import React from 'react';

const Privacy = () => {
    return (
        <div className="container" style={{ padding: '4rem 1rem' }}>
            <h2 className="section-title">Privacy Policy</h2>
            <div className="card" style={{ padding: '2rem', lineHeight: '1.8' }}>
                <p><strong>1. Information Collection</strong></p>
                <p>We collect information you provide directly to us, such as when you create an account, make a purchase, or contact us.</p>

                <p><strong>2. Use of Information</strong></p>
                <p>We use the information we collect to provide, maintain, and improve our services, including processing transactions and sending you related information.</p>

                <p><strong>3. Data Security</strong></p>
                <p>We implement reasonable security measures to protect your personal information.</p>
            </div>
        </div>
    );
};

export default Privacy;
