import React from "react";
import Feature from "Feature.jsx";

const PricingCard = ({ pricing }) => {
    const {name, price, description, features} = pricing;
  return (
    <div className="border rounded-xl p-2">
      {/* Card header */}
      <div>
        <h1 className="text-2xl">{name}</h1>
        <h4 className="text-xl">${price}</h4>
      </div>
      <div>
        <p className="mt-3 text-justify mb-5">{description}</p>
        {
            features.map((feature, index) => <Feature key = {index} feature= {feature} ></Feature>)
        }
      </div>
    </div>
  );
};

export default PricingCard;
