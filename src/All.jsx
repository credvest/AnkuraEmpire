import Navbar from "./components/NavbarSec/Navbar";
import Hero from "./components/HeroSec/Hero";
import Form from "./components/FormSec/Form";
import CondStyle from "./components/ConSec/CondStyle";
import Demand from "./components/DemandSec/Demand";
import Amenities from "./components/AmenitiesSec/Amenities";
import ImageCarousel from "./components/CarouselSection/ImageCarousel";
import Map from "./components/MapSec/Map";
import Footer from "./components/FooterSec/Footer";
import Signature from "./components/SignatureSec/Signature";
import Crafted from "./components/CraftedSec/Crafted";
import Last from "./components/Lastsec/Last";
import Scrollable from "./components/ScrollSec/Scroll";
import Popup from "./components/PopupSec/Popup";

function All() {
    return (
        <>
            <Navbar />
            <Hero />
            <Form />
            <CondStyle />
            <Crafted />
            <Signature />
            <Demand />
            <Amenities />
            <ImageCarousel />
            <Map />
            <Footer />
            <Last />
            <Scrollable />
            <Popup />
        </>
    );
}

export default All;
