import { AppProvider } from "./context/AppProvider.jsx"
import { Home } from "./ui/Home"
import { Menu } from "./ui/Menu"

export const App = () => {
  return (
    <>
  <AppProvider>

    <Menu/>
    <Home/>
  </AppProvider>
    </>
  )
}
