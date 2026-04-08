import Footer from "../components/footer/Footer";
import Header from "../components/header/Header";
import PricingSection from "../components/pricing/PricingSection";
import StacsSection from "../components/stacs/StacsSection";
import Steps from "../components/stepSection/Steps";
import WorkFlow from "../components/workFlow/WorkFlow";

const Home = () => {
    return (
        <>
        <Header />
        <StacsSection />
        <Steps />
        <PricingSection />
        <WorkFlow />
        <Footer />
            
        </>
    );
};

export default Home;