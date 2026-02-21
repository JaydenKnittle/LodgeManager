import { Route, BrowserRouter as Router, Routes } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import Booking from './pages/Booking';
import Home from './pages/Home';
import Map from './pages/Map';
import RoomDetail from './pages/RoomDetail';
import Dashboard from './pages/admin/Dashboard';
import ManageBookings from './pages/admin/ManageBookings';
import ManageMap from './pages/admin/ManageMap';
import ManageRooms from './pages/admin/ManageRooms';

function App() {
    const { isAdmin } = useAuth();

    return (
        <Router>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/map" element={<Map />} />
                <Route path="/room/:roomId" element={<RoomDetail />} />
                <Route path="/booking/:roomId" element={<Booking />} />
                {isAdmin && (
                    <>
                        <Route path="/admin" element={<Dashboard />} />
                        <Route path="/admin/map" element={<ManageMap />} />
                        <Route path="/admin/rooms" element={<ManageRooms />} />
                        <Route path="/admin/bookings" element={<ManageBookings />} />
                    </>
                )}
            </Routes>
        </Router>
    );
}

export default App;