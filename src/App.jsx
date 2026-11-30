import "./index.css";
import FireCursor from "./components/FireCursor";

import BackgroundLight from "./components/BackgroundLight";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ActionStepsSection from "./components/ActionStepsSection";
import ServicesHoverTopics from "./components/ServicesHoverTopics";
import BrandsStrip from "./BrandsStrip";
import WelcomeActions from "./components/WelcomeActions";
import ServicesHover from "./components/ServicesHover";
import MainFeatures from "./MainFeatures";
import WhyChooseUs from "./components/WhyChooseUs";
import CurvedScaleCarousel from "./components/CurvedScaleCarousel";
import GrowthSection from "./components/GrowthSection";
import ParallaxSection from "./components/ParallaxSection";
import StatsSection from "./components/StatsSection";
import DualVerticalImageScroll from "./components/DualVerticalImageScroll";
import EventTypesSection from "./components/EventTypesSection";
import ServicesSection from "./components/ServicesSection";
import CelebrationServices from "./components/CelebrationServices";
import EventHeroSplit from "./components/EventHeroSplit";
import MergedEventParallax from "./components/MergedEventParallax";
import TopEventPlannerCTA from "./components/TopEventPlannerCTA";
import ServicesSlider from "./components/ServicesSlider";
import CorporateStageSection from "./components/CorporateStageSection";
import CorporateDifferenceSection from "./components/CorporateDifferenceSection";
import FeaturedWorkCarousel from "./components/FeaturedWorkCarousel";
import WhyChooseGrid from "./components/WhyChooseGrid";
import PromoDualCards from "./components/PromoDualCards";
import GallerySection from "./components/GallerySection";
import CreativeProcessCTA from "./components/CreativeProcessCTA";
import IntentSelectorSection from "./components/IntentSelectorSection";
import Contact from "./components/Contact";
import StatsHighlightSection from "./components/StatsHighlightSection";
import AutoScrollGallery from "./components/AutoScrollGallery";
import LatestInsights from "./components/LatestInsights";
import FAQSection from "./components/FAQSection";
import ContactCTASection from "./components/ContactCTASection";
// import ContactSplitInfo from "./components/ContactSplitInfo";
import Footer from "./components/Footer";
import HealthHeroSection from "./components/HealthHeroSection";



export default function App() {
  return (
    <>
      <FireCursor />   {/* ✅ ADD HERE – TOP MOST */}

      <BackgroundLight />
      <Navbar />
      <Hero />
      <ActionStepsSection />
          <CorporateDifferenceSection />
         <StatsHighlightSection />
      <ServicesHoverTopics />
      <CurvedScaleCarousel />
      {/* <ServicesHover /> */}
      <HealthHeroSection /> 
      {/* <BrandsStrip /> */}
  
      {/* <StatsSection /> */}
   
       <CelebrationServices />

      <ServicesSlider />
 <PromoDualCards />
    

       
       {/* <EventHeroSplit />  
        <IntentSelectorSection /> */}
       <EventTypesSection />
        
      <FeaturedWorkCarousel />
      
  <CreativeProcessCTA />
        
     
      
      {/* <ServicesSection /> */}
      {/* <MainFeatures /> */}
    
      {/* <ParallaxSection /> */}
      
     
{/* 
      <CorporateStageSection />

      <WelcomeActions />
      <WhyChooseUs />
      <GrowthSection /> */}

      {/* <MergedEventParallax /> */}
      {/* <WhyChooseGrid /> */}
 {/* <AutoScrollGallery /> */}
     
      <LatestInsights />
      {/* <Contact /> */}
      {/* <GallerySection /> */}
     <DualVerticalImageScroll />

      <FAQSection />
      {/* <ContactSplitInfo /> */}
      <ContactCTASection />
   
      {/* <TopEventPlannerCTA /> */}
      <Footer />
    </>
  );
}
