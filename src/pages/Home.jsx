import { Suspense } from "react";

import { ToastContainer } from "react-toastify";
import Footer from "../components/footer/Footer";
import Header from "../components/header/Header";
import Loader from "../components/loader/Loader";
import PricingSection from "../components/pricing/PricingSection";
import Products from "../components/products/Products";
import StacsSection from "../components/stacs/StacsSection";
import Steps from "../components/stepSection/Steps";
import WorkFlow from "../components/workFlow/WorkFlow";

const productPromise = fetch("/product.json").then((res) => res.json());

const Home = () => {
  return (
    <>
      <Header />
      <StacsSection />
      <Suspense fallback={<Loader />}>
        <Products productPromise={productPromise} />
      </Suspense>
      <Steps />
      <PricingSection />
      <WorkFlow />
      <Footer />
      {/* react-toastify */}
      <ToastContainer />
    </>
  );
};

export default Home;
