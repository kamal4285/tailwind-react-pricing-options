import React from 'react';
import PricingFeatures from './PricingFeatures';

const PricingCard = ({pricing}) => {
    const {name, price, description, features} = pricing;
    return (
        <div className='flex flex-col border bg-blue-500 rounded-2xl p-4'>
           {/* card heading */}
           <div>
            <h1 className='text-7xl'>{name}</h1>
            <h4 className='text-4xl'>{price}</h4>
           </div>
           {/* card body */}
           <div className='p-4 mt-4 bg-blue-700 rounded-2xl flex-1'>
            <p>{description}</p>
            {
                features.map((feature, index) => <PricingFeatures key={index} feature={feature}></PricingFeatures>)
            }
           </div>
           <button className='btn w-full mt-4'>Subscribe</button>
        </div>
    );
};

export default PricingCard;