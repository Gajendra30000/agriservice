import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { logout } from "./redux/slices/authSlice";

// Auth Pages
import Register from "./pages/Register";
import Login from "./pages/Login";
import Landing from "./pages/Landing";

// Farmer Pages
import WeatherPage from "./pages/farmer/WeatherPage";
import CropRecommendation from "./pages/farmer/CropRecommendation";
import MarketPrices from "./pages/farmer/MarketPrices";
import CropDiagnosis from "./pages/farmer/CropDiagnosis";
import GovtSchemes from "./pages/farmer/GovtSchemes";
import AgroChat from "./pages/farmer/AgroChat";

// Admin Pages
import AdminDashboard from "./pages/AdminDashboard";
import UserManagement from "./pages/admin/UserManagement";
import ReviewOrders from "./pages/admin/ReviewOrders";
import Analytics from "./pages/admin/Analytics";
import Settings from "./pages/admin/Settings";

// Layouts
import MainLayout from "./layouts/MainLayout";

// Marketplace & Community
import CommunityHub from "./pages/CommunityHub";
import Marketplace from "./pages/Marketplace";
import Profile from "./pages/Profile";

function App() {
    const { user } = useSelector((state) => state.auth);
    const dispatch = useDispatch();

    const handleLogout = () => {
        dispatch(logout());
    };

    return (
        <Router>
            <Routes>
                {/* Public Routes */}
                <Route path="/" element={!user ? <Landing /> : <Navigate to={user.role === 'admin' ? '/admin-dashboard' : '/farmer/weather'} />} />
                <Route path="/login" element={!user ? <Login /> : <Navigate to="/" />} />
                <Route path="/register" element={!user ? <Register /> : <Navigate to="/" />} />

                {/* Authenticated Routes with Top Navbar */}
                <Route element={<MainLayout />}>
                    {/* Admin Routes */}
                    <Route
                        path="/admin-dashboard"
                        element={user && user.role === "admin" ? <AdminDashboard user={user} /> : <Navigate to="/login" />}
                    />
                    <Route
                        path="/admin-users"
                        element={user && user.role === "admin" ? <UserManagement /> : <Navigate to="/login" />}
                    />
                    <Route
                        path="/admin-orders"
                        element={user && user.role === "admin" ? <ReviewOrders /> : <Navigate to="/login" />}
                    />
                    <Route
                        path="/admin-analytics"
                        element={user && user.role === "admin" ? <Analytics /> : <Navigate to="/login" />}
                    />
                    <Route
                        path="/admin-settings"
                        element={user && user.role === "admin" ? <Settings /> : <Navigate to="/login" />}
                    />

                    {/* Farmer Routes */}
                    <Route path="/farmer/weather" element={user ? <WeatherPage /> : <Navigate to="/login" />} />
                    <Route path="/farmer/recommendation" element={user ? <CropRecommendation /> : <Navigate to="/login" />} />
                    <Route path="/farmer/market" element={user ? <MarketPrices /> : <Navigate to="/login" />} />
                    <Route path="/farmer/diagnosis" element={user ? <CropDiagnosis /> : <Navigate to="/login" />} />
                    <Route path="/farmer/schemes" element={user ? <GovtSchemes /> : <Navigate to="/login" />} />
                    <Route path="/farmer/chat" element={user ? <AgroChat /> : <Navigate to="/login" />} />

                    {/* Shared Routes */}
                    <Route path="/marketplace" element={user ? <Marketplace /> : <Navigate to="/login" />} />
                    <Route path="/community" element={user ? <CommunityHub /> : <Navigate to="/login" />} />
                    <Route path="/profile" element={user ? <Profile /> : <Navigate to="/login" />} />
                </Route>

                {/* Catch all */}
                <Route path="*" element={<Navigate to="/" />} />
            </Routes>
        </Router>
    );
}

export default App;
