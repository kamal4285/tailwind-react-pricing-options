import React, { use } from 'react';
import PricingCard from '../PricingCard/PricingCard';
import DaisyPricing from '../PricingCard/DaisyPricing';

const PricingOptions = ({pricingPromise}) => {
    const pricingData = use(pricingPromise);
    //console.log(pricingData);
    return (
        <div>
             <h2 className='text-5xl text-center my-10'>Get Our Membership</h2>
            <div className='grid md:grid-cols-3 gap-3'>
                {/* {
                    pricingData.map(pricing => <PricingCard key={pricing.id} pricing={pricing}></PricingCard>)
                } */}
                {
                    pricingData.map((pricing, index) => <DaisyPricing key={index} pricing={pricing}></DaisyPricing>)
                }
            </div>
        </div>
    );
};

export default PricingOptions;