import AdminWelcome from "../components/AdminWelcome"
import DashboardSummary from "../components/dashBoard"
import DashboardTodo from "../components/Todo"

const FrontPage = () => {
  return (
    <div>
    <AdminWelcome/>
    <DashboardSummary/>
    <DashboardTodo/>
    </div>
  )
}

export default FrontPage