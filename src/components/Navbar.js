import { useLocation } from 'react-router-dom';

const Navbar = () => {

  const location = useLocation();

  const routeNames = {
    "/app/dashboard":"Dashboard",
    "/app/orders":"Orders",
    "/app/invoices":"Invoices",
    "/app/askAi":"Ask Ai"
  }

  const currentTitle = routeNames[location.pathname] || "Dashboard"

  return (
    <div>
      <div className="text-xl border-b-2 p-4 font-semibold">
        {
          currentTitle
        }
      </div>
    </div>
  )
}

export default Navbar
