import { Provider } from "react-redux";
import { store } from "./redux/store";
import HomeSection from "./pages/HomeSection.jsx";
import CapabilitiesSection from "./pages/CapabilitiesSection.jsx";
import RecentProjectsSection from "./pages/RecentProjectsSection.jsx";
import CaseStudiesSection from "./pages/CaseStudiesSection.jsx";
import AboutMasonrySection from "./pages/AboutMasonrySection.jsx";
import TestimonialSection from "./pages/TestimonialSection.jsx";
import FooterSection from "./pages/FooterSection.jsx";

function App() {
  return (
    <Provider store={store}>
      <HomeSection />
      <CapabilitiesSection />
      <RecentProjectsSection />
      <CaseStudiesSection />
      <AboutMasonrySection />
      <TestimonialSection />
      <FooterSection />
    </Provider>
  );
}

export default App;
