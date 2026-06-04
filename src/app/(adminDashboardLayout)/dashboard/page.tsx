import RecentActivities from "./dashboard-overview/_component/RecentActivities"
import SalesAnalytics from "./dashboard-overview/_component/SalesAnalytics"
import StatsCards from "./dashboard-overview/_component/StatsCards"


const DashboardOverviewPage = () => {
  return (
    <div>
      <StatsCards />
      <SalesAnalytics/>
      <RecentActivities/>
    </div>
  )
}

export default DashboardOverviewPage