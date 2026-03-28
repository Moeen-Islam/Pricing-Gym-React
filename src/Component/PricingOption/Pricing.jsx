import React,{ use } from 'react';
import PricingCard from '../PricingCard/PricingCard';

const Pricing = ({pricingPromise}) => {

    const pricingData = use(pricingPromise)
    
    return (
        <div>
            <h2 className='text-center text-3xl mb-5'>Get our Membership</h2>
            <div className='grid md:grid-cols-3 gap-4'>
                {
                    pricingData.map(pricing => <PricingCard key={pricing.id} pricing={pricing}></PricingCard>)
                }
            </div>
        </div>
    );
};

export default Pricing;