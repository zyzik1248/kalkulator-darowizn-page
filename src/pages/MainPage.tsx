import AdditionalDonationInfo from "../components/mainPage/AdditionalDonationInfo"
import DonationCostInfo from "../components/mainPage/DonationCostInfo"
import Header from "../components/mainPage/Header"
import TaxSettlementInfo from "../components/mainPage/TaxSettlementInfo"

function MainPage() {
    return (
        <>
            <Header />
            <DonationCostInfo/>
            <TaxSettlementInfo/>
            <AdditionalDonationInfo/>
        </>
    )
}

export default MainPage