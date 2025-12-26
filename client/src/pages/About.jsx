import React from 'react';

const About = () => {
    return (
        <div className="container" style={{ padding: '4rem 1rem' }}>
            <h2 className="section-title">About Us</h2>
            <div className="card" style={{ padding: '2rem' }}>
                <p style={{ marginBottom: '1rem' }}>
                    Welcome to <strong>Gentleman's Attire</strong>, where style meets sophistication.
                    Founded in 2024, our mission is to provide the modern gentleman with premium quality clothing that exudes confidence and class.
                </p>
                <p>
                    We source the finest fabrics from around the globe and work with master tailors to bring you unparalleled collections.
                </p>
            </div>
        </div>
    );
};

export default About;
