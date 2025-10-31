import All from "./All";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Privacy from "./components/PrivacySec/Privacy";
import Terms from "./components/TermSec/Terms";
import Cookies from "./components/CookieSec/Cookies";

// import Thankyou from "./components/ThankYouSec/Thankyou";

function App() {
    return (
        <Router>
            <Routes>
                <Route path="/" element={<All />} />
                {/* <Route path="/thank-you" element={<Thankyou />} /> */}
                <Route path="/privacy-policy" element={<Privacy />} />
                <Route path="/cookies-policy" element={<Cookies />} />
                <Route path="/users-policy" element={<Terms />} />
            </Routes>
        </Router>
    );
}

export default App;
