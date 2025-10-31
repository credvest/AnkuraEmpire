import React from "react";
import "./Cookies.css";
import Navbar from "../NavbarSec/Navbar";
import Last from "../Lastsec/Last";

const Cookies = () => {
    return (
        <>
            <Navbar />
            <div className="cookies-container">
                <p className="cookies-main-heading">What are cookies?</p>
                <p className="cookies-text">
                    Cookies are small text files that are stored on your
                    computer or mobile device when you visit a website. They
                    allow the website to store your actions and preferences
                    (such as login, language, font size, and other display
                    preferences) over a period of time, so you don’t have to
                    keep re-entering them whenever you come back to the site or
                    browse from one page to another.
                </p>

                <p className="cookies-sub-heading">How do we use cookies?</p>
                <p className="cookies-text">
                    Our website uses cookies to improve your user experience by
                    enabling the website to remember you, either for the
                    duration of your visit (using a "session cookie") or for
                    repeat visits (using a "persistent cookie"). We do not use
                    cookies for tracking purposes or to collect personal
                    information about you.
                </p>

                <p className="cookies-sub-heading">How to control cookies?</p>
                <p className="cookies-text">
                    You can control and/or delete cookies as you wish. You can
                    delete all cookies that are already on your computer, and
                    you can set most browsers to prevent them from being placed.
                    If you do this, however, you may have to manually adjust
                    some preferences every time you visit a site, and some
                    services and functionalities may not work.
                </p>
            </div>
            <Last />
        </>
    );
};

export default Cookies;
