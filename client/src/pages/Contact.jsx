import React from 'react';

const Contact = () => {
    return (
        <div className="container" style={{ padding: '4rem 1rem' }}>
            <h2 className="section-title">Contact Us</h2>
            <div className="grid grid-cols-2" style={{ gap: '2rem' }}>
                <div className="card" style={{ padding: '2rem' }}>
                    <h3>Get in Touch</h3>
                    <p style={{ marginTop: '1rem' }}>Email: support@gentlemansattire.com</p>
                    <p>Phone: +1 800 123 4567</p>
                    <p>Address: 123 Fashion Blvd, New York, NY</p>
                </div>

                <form className="card" style={{ padding: '2rem' }}>
                    <input placeholder="Your Name" />
                    <input placeholder="Your Email" />
                    <textarea placeholder="Message" rows={5}></textarea>
                    <button className="btn btn-primary" onClick={e => e.preventDefault()}>Send Message</button>
                </form>
            </div>
        </div>
    );
};

export default Contact;
