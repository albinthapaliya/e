import React from 'react';
import Hero from '../components/Hero';
import ProductSection from '../components/ProductSection';
import AdvisorSection from '../components/AdvisorSection';
import ContactSection from '../components/ContactSection';

const Home: React.FC = () => {
    return (
        <>
            <Hero />
            <ProductSection />
            <AdvisorSection />
            <ContactSection />
        </>
    );
};

export default Home;
