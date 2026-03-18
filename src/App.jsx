import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import BookingPage from "./pages/BookingPage";
import CollectionPage from "./pages/CollectionPage";
import Privacy from "./pages/footer/Privacy";
import Terms from "./pages/footer/Terms";
import Careers from "./pages/footer/Careers";
import HelpCenter from "./pages/footer/HelpCenter";
import AirCover from "./pages/footer/AirCover";
import SafetyInfo from "./pages/footer/SafetyInfo";
import CancellationOptions from "./pages/footer/CancellationOptions";
import AirbnbOrg from "./pages/footer/AirbnbOrg";
import Discrimination from "./pages/footer/Discrimination";
import Accessibility from "./pages/footer/Accessibility";
import HostYourHome from "./pages/footer/HostYourHome";
import AirCoverHosts from "./pages/footer/AirCoverHosts";
import HostingResources from "./pages/footer/HostingResources";
import CommunityForum from "./pages/footer/CommunityForum";
import Newsroom from "./pages/footer/Newsroom";
import NewFeatures from "./pages/footer/NewFeatures";
import Investors from "./pages/footer/Investors";
import Experiences from "./pages/Experiences";
import ExperienceDetail from "./pages/ExperienceDetail";
import Services from "./pages/Services";
import LoginPage from "./pages/LoginPage";
import "./App.css";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/book/:listingId" element={<BookingPage />} />
        <Route path="/collection/:collectionId" element={<CollectionPage />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="/careers" element={<Careers />} />
        <Route path="/help-center" element={<HelpCenter />} />
        <Route path="/aircover" element={<AirCover />} />
        <Route path="/safety" element={<SafetyInfo />} />
        <Route path="/cancellation" element={<CancellationOptions />} />
        <Route path="/airbnb-org" element={<AirbnbOrg />} />
        <Route path="/discrimination" element={<Discrimination />} />
        <Route path="/accessibility" element={<Accessibility />} />
        <Route path="/host-your-home" element={<HostYourHome />} />
        <Route path="/aircover-hosts" element={<AirCoverHosts />} />
        <Route path="/hosting-resources" element={<HostingResources />} />
        <Route path="/community-forum" element={<CommunityForum />} />
        <Route path="/newsroom" element={<Newsroom />} />
        <Route path="/new-features" element={<NewFeatures />} />
        <Route path="/investors" element={<Investors />} />
        <Route path="/experiences" element={<Experiences />} />
        <Route path="/experiences/:experienceId" element={<ExperienceDetail />} />
        <Route path="/services" element={<Services />} />
        <Route path="/login" element={<LoginPage />} />
      </Routes>
    </Router>
  );
}

export default App;
