import "./Terms.css";
import Navbar from "../NavbarSec/Navbar";
import Last from "../Lastsec/Last";

const Terms = () => {
    return (
        <>
            <Navbar />
            <div className="terms-container">
                <p className="terms-main-heading">Terms of Use</p>
                <p className="terms-text">
                    By using our website, you agree to abide by these terms.
                    We’re thrilled to have you with us, but let’s lay down some
                    ground rules.
                </p>

                <p className="terms-sub-heading">1. Use of Content</p>
                <p className="terms-text">
                    All content on this website, including text, images, and
                    designs, is the property of Grahm Marketing Management
                    L.L.C-FZ. Any use of our content for purposes other than
                    personal or non-commercial use, without our explicit written
                    permission, is strictly prohibited.
                </p>

                <p className="terms-sub-heading">2. User Conduct</p>
                <p className="terms-text">
                    You agree not to engage in any activity that may harm,
                    disrupt, or compromise our website or the experience of
                    other users. This includes, but is not limited to, malicious
                    activity, spamming, or unauthorized access attempts.
                </p>

                <p className="terms-sub-heading">3. Accuracy of Information</p>
                <p className="terms-text">
                    While we strive to keep all information on this website
                    accurate and up to date, errors may occur. We do not
                    guarantee the completeness, reliability, or accuracy of the
                    information provided, and we disclaim liability for any
                    decisions made based on this content.
                </p>

                <p className="terms-sub-heading">4. Third-Party Links</p>
                <p className="terms-text">
                    Our website may contain links to third-party websites. We do
                    not control or endorse the content of these websites and are
                    not responsible for any issues that may arise from your use
                    of them.
                </p>

                <p className="terms-sub-heading">5. Privacy</p>
                <p className="terms-text">
                    Your privacy is important to us. Please review our
                    <a href="/privacy-policy" className="terms-link">
                        Privacy Policy
                    </a>{" "}
                    for details on how we collect, use, and protect your data.
                </p>

                <p className="terms-sub-heading">6. Changes to Terms</p>
                <p className="terms-text">
                    We may update these Terms of Service at any time without
                    prior notice. Please review this section periodically to
                    stay informed.
                </p>

                <p className="terms-sub-heading">7. Termination</p>
                <p className="terms-text">
                    We reserve the right to suspend or terminate your access to
                    our website if you violate these terms or engage in any
                    activity that compromises our services.
                </p>
                <p className="terms-sub-heading">8. Limitation of Liability</p>
                <p className="terms-text">
                    To the fullest extent permitted by law, Grahm Marketing
                    Management L.L.C-FZ shall not be liable for any direct,
                    indirect, incidental, or consequential damages arising from
                    your use of this website.
                </p>
                <p className="terms-sub-heading">9. Governing Law</p>
                <p className="terms-text">
                    These Terms of Service shall be governed by and construed in
                    accordance with the laws of the United Arab Emirates.
                </p>

                <p className="terms-sub-heading">8. Contact Us</p>
                <p className="terms-text">
                    For inquiries or clarification, feel free to write to us at:
                    <a
                        href="mailto:info@grahmmarketing.com
"
                    >
                        info@grahmmarketing.com
                    </a>
                </p>

                <p className="terms-text">
                    Thank you for choosing Grahm Marketing Management L.L.C-FZ.
                </p>
            </div>
            <Last />
        </>
    );
};

export default Terms;
