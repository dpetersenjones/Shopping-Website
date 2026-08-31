import React, { useState, useEffect } from 'react';
import OnSaleCard from "./OnSaleCard"

function OnSaleBanner() {
    const [currentIndex, setCurrentIndex] = useState(0);
    const ads = [];
    for (let i = 0; i < 10; i++) {
        ads.push(i);
    }
    useEffect(() => {
        const interval = setInterval(() => {
          setCurrentIndex((prevIndex) => (prevIndex + 1) % ads.length);
        }, 15000); // Change ad every 15 seconds
    
        return () => clearInterval(interval); // Cleanup on component unmount
      }, [ads.length]);

    return (
    <div className="on-sale-banner">
        <div className="carousel-wrapper" style={{ transform: `translateX(-${currentIndex * 100}%)` }}>
            {ads.map((item, index) => (
                <OnSaleCard key = {index} />
            ))}
        </div>
    </div>)
}

export default OnSaleBanner