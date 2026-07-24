import { Routes, Route } from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import Rooms from "./pages/Rooms";
import Bookings from "./pages/Bookings";
import Customers from "./pages/Customers";
import Offers from "./pages/Offers";
import Gallery from "./pages/Gallery";
import Restaurant from "./pages/Restaurant";
import CMS from "./pages/CMS";
import Reports from "./pages/Reports";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/rooms" element={<Rooms />} />
      <Route path="/bookings" element={<Bookings />} />
      <Route path="/customers" element={<Customers />} />
      <Route path="/offers" element={<Offers />} />
      <Route path="/gallery" element={<Gallery />} />
      <Route path="/restaurant" element={<Restaurant />} />
      <Route path="/cms" element={<CMS />} />
      <Route path="/reports" element={<Reports />} />
    </Routes>
  );
}

export default App;