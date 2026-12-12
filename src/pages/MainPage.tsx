import AdditionalDonationInfo from "../components/mainPage/AdditionalDonationInfo"
import DonationCostInfo from "../components/mainPage/DonationCostInfo"
import EmbedInstructions from "../components/mainPage/EmbedInstructions"
import Faq from "../components/mainPage/Faq"
import Header from "../components/mainPage/Header"
import TaxSettlementInfo from "../components/mainPage/TaxSettlementInfo"

function MainPage() {
    return (
        <>
            <Header />
            <DonationCostInfo/>
            <TaxSettlementInfo/>
            <AdditionalDonationInfo/>
            <EmbedInstructions/>
            <Faq/>
        </>
    )
}

export default MainPage