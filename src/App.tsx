import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import LandingPage from "./pages/LandingPage";
import CreateRoomPage from "./pages/CreateRoomPage";
import JoinRoomPage from "./pages/JoinRoomPage";
import RoomLobbyPage from "./pages/RoomLobbyPage";
import PhotoCapturePage from "./pages/PhotoCapturePage";
import ProgressPage from "./pages/ProgressPage";
import FinalRevealPage from "./pages/FinalRevealPage";
import UpgradePage from "./pages/UpgradePage";
import CollageTestPage from "./pages/CollageTestPage";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/create" element={<CreateRoomPage />} />
          <Route path="/join" element={<JoinRoomPage />} />
          <Route path="/test/collage" element={<CollageTestPage />} />
          <Route path="/room/:roomCode" element={<RoomLobbyPage />} />
          <Route path="/room/:roomCode/capture" element={<PhotoCapturePage />} />
          <Route path="/room/:roomCode/progress" element={<ProgressPage />} />
          <Route path="/room/:roomCode/reveal" element={<FinalRevealPage />} />
          <Route path="/room/:roomCode/upgrade" element={<UpgradePage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;