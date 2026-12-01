import { lazy, Suspense, useEffect, useRef, useState } from "react";

import SEO from "../components/common/SEO";
import HeroSection from "../components/home/HeroSection";
import AboutSection from "../components/home/AboutSection";

// Lazy-loaded sections
const ModelSection = lazy(() => import("../components/home/ModelSection"));
const VideoGallerySection = lazy(
  () => import("../components/home/VideoGallerySection")
);
const PricingSection = lazy(() => import("../components/home/PricingSection"));
const UGCPlanningSection = lazy(
  () => import("../components/home/UGCPlanningSection")
);

// Load section when it approaches the viewport
const LazySection = ({ Component }) => {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "250px 0px" }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref}>
      {isVisible && (
        <Suspense fallback={null}>
          <Component />
        </Suspense>
      )}
    </div>
  );
};

const Home = () => {
  return (
    <main>
      <SEO />

      {/* Initial load */}
      <HeroSection />
      <AboutSection />

      {/* Deferred loading */}
      <LazySection Component={ModelSection} />
      <LazySection Component={VideoGallerySection} />
      <LazySection Component={PricingSection} />
      <LazySection Component={UGCPlanningSection} />
    </main>
  );
};

export default Home;


// import SEO from "../components/common/SEO"
// import AboutSection from "../components/home/AboutSection"
// import HeroSection from "../components/home/HeroSection"
// import ModelSection from "../components/home/ModelSection"
// import PricingSection from "../components/home/PricingSection"
// import VideoGallerySection from "../components/home/VideoGallerySection"
// import UGCPlanningSection from '../components/home/UGCPlanningSection'



// const Home = () => {
//   return (
//     <main>
//         <SEO />
//         <HeroSection/>
//         <AboutSection/>
//         <ModelSection/>
//         <VideoGallerySection/>
//         <PricingSection/>
//         <UGCPlanningSection/>
        
//     </main>
//   )
// }

// export default Home