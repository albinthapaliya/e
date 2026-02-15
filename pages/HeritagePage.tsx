import React from 'react';
import AboutSection from '../components/AboutSection';
import ContactSection from '../components/ContactSection'; // Reusing as footer for consistency

const HeritagePage: React.FC = () => {
    return (
        <>
            {/* Adding a simple spacer as header is fixed */}
            <div className="h-20 bg-stone-900 md:h-24"></div>
            <AboutSection />
            <ContactSection />
        </>
    );
};

export default HeritagePage;
