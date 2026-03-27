import HeroSection from "./components/HeroSection";
import DiscoverSection from "./components/DiscoverSection";
import VerifySection from "./components/VerifySection";
import OptimizeSection from "./components/OptimizeSection";
import ApplySection from "./components/ApplySection";
import TrackSection from "./components/TrackSection";
import NotificationPopup from "./components/NotificationPopup";

export default function App() {
  return (
    <div className="min-h-screen w-full bg-[#0B0F1A] overflow-x-hidden">
      {/* Background gradient effects */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-[#b26eff] rounded-full opacity-10 blur-[120px]"></div>
        <div className="absolute top-1/3 right-1/4 w-[500px] h-[500px] bg-[#c78fff] rounded-full opacity-10 blur-[100px]"></div>
        <div className="absolute bottom-1/4 left-1/3 w-[700px] h-[700px] bg-[#b26eff] rounded-full opacity-5 blur-[140px]"></div>
      </div>

      {/* Content */}
      <div className="relative z-10">
        <HeroSection />
        <DiscoverSection />
        <VerifySection />
        <OptimizeSection />
        <ApplySection />
        <TrackSection />
      </div>

      {/* Notification Popup */}
      <NotificationPopup />
    </div>
  );
}