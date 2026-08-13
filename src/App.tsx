import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { AppProvider } from "./context/AppContext";
import { Layout } from "./components/Layout";
import { ScrollToTop } from "./components/ScrollToTop";
import { Landing } from "./pages/Landing";
import { Profile } from "./pages/Profile";
import { Mentors } from "./pages/Mentors";
import { Opportunities } from "./pages/Opportunities";
import { Growth } from "./pages/Growth";
import { MentorSignup } from "./pages/MentorSignup";

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Landing />} />
            <Route path="profile" element={<Profile />} />
            <Route path="mentors" element={<Mentors />} />
            <Route path="opportunities" element={<Opportunities />} />
            <Route path="growth" element={<Growth />} />
            <Route path="become-a-mentor" element={<MentorSignup />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
}

