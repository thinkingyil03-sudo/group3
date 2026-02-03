import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import CentralChat from "@/components/CentralChat";

export default function Chat() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navigation />
      <div className="flex-1">
        <CentralChat />
      </div>
      <Footer />
    </div>
  );
}
