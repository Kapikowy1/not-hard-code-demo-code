import './App.css'

import Footer from "./layout/Footer.tsx";
import LandingPage from "./pages/landingPage/LandingPage.tsx";
import Contact from "./pages/contact/Contact.tsx";
import './navigation/navigation.css'
import './pages/landingPage/landingPage.css'
import './layout/layout.css'
import './pages/contact/contact.css'
import './pages/about/about.css'
import { HashRouter, Route, Routes } from "react-router-dom"; // <-- zmiana tutaj
import About from "./pages/about/About.tsx";
import TermsOfService from "./pages/termsofservice/TermsOfService.tsx";
import Payment from "./pages/payment/Payment.tsx";
import GetCourseView from "./pages/getCourseView/GetCourseView.tsx";
import Header from "./layout/Header.tsx";

const App = () => {
    return (
        <div style={{ height: '100vh', overflow: 'auto' }}>
            <HashRouter> {/* <-- zmiana tutaj */}
                <a href="#main" className="skip-link">Skip to main content</a>
                <Header />

                <Routes>
                    <Route path="/" element={<LandingPage />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/contact" element={<Contact />} />
                    <Route path="/get-course" element={<GetCourseView />} />
                    <Route path="/terms-of-service" element={<TermsOfService />} />
                    <Route path="/payment" element={<Payment />} />
                </Routes>

                <Footer />
            </HashRouter>
        </div>
    )
}

export default App;