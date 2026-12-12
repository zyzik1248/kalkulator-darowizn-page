import Footer from "../components/layout/Footer"
import Menu from "../components/layout/Menu"
import AdditionalDonationInfo from "../components/mainPage/AdditionalDonationInfo"
import ChangesInfo from "../components/mainPage/ChangesInfo"
import DonationCostInfo from "../components/mainPage/DonationCostInfo"
import EmbedInstructions from "../components/mainPage/EmbedInstructions"
import Faq from "../components/mainPage/Faq"
import Header from "../components/mainPage/Header"
import RedInfo from "../components/mainPage/RedInfo"
import TaxSettlementInfo from "../components/mainPage/TaxSettlementInfo"

function MainPage() {
    return (
        <>
            <Menu />
            <Header />
            <DonationCostInfo />
            <TaxSettlementInfo />
            <AdditionalDonationInfo />
            <EmbedInstructions />
            <Faq />
            <ChangesInfo />
            <RedInfo />
            <Footer/>
        </>
    )
}

export default MainPage