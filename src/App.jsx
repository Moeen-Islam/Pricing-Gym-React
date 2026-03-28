import { Suspense } from "react";
import "./App.css";
import DaisyNav from "./Component/DaisyNav/DaisyNav.jsx"
import Navbar from "./Component/Navbar/Navbar.jsx"
import Pricing from "./Component/PricingOption/Pricing.jsx";

const pricingPromise = fetch('pricingData.json').then(res => res.json())


function App() {

  return (
    <>
      <header className="max-w-300 mx-auto mb-10">
        <Navbar></Navbar>
        {/* <DaisyNav></DaisyNav> */}
      </header>

      <main className="max-w-300 mx-auto">
        <Suspense fallback= {<span className="loading loading-spinner loading-lg"></span>}>
          <Pricing pricingPromise ={pricingPromise}></Pricing>
        </Suspense>
      </main>
    </>
  );
}

export default App;
