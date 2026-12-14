import HeaderChanges from "../components/regulationsPage/HeaderChanges"
import UnchangedRules from "../components/regulationsPage/UnchangedRules"
import UpcomingChanges2027 from "../components/regulationsPage/UpcomingChanges2027"
import YearComparison from "../components/regulationsPage/YearComparison"

function Regulations2026() {
    return (
        <>
            <HeaderChanges />
            <YearComparison />
            <UpcomingChanges2027/>
            <UnchangedRules/>
        </>
    )
}

export default Regulations2026