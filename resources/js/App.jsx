import { useEffect } from 'react';
import Marketplace from './pages/Marketplace.jsx';
import PartnerLogin from './pages/PartnerLogin.jsx';
import PartnerDashboard from './pages/PartnerDashboard.jsx';
import PartnerVehiclePage from './pages/PartnerVehiclePage.jsx';
import AdminPanel from './pages/AdminPanel.jsx';
import AdminCompanyVehicles from './pages/AdminCompanyVehicles.jsx';
import AdminVehiclePage from './pages/AdminVehiclePage.jsx';
import CompanyStore from './pages/CompanyStore.jsx';
import { useRoute } from './lib/router.jsx';

const editMatch = (path) => path.match(/^\/partner\/vehicles\/(\d+)\/edit$/);
const adminCompanyVehiclesMatch = (path) => path.match(/^\/admin\/companies\/(\d+)\/vehicles$/);
const adminCompanyVehicleNewMatch = (path) => path.match(/^\/admin\/companies\/(\d+)\/vehicles\/new$/);
const adminCompanyVehicleEditMatch = (path) => path.match(/^\/admin\/companies\/(\d+)\/vehicles\/(\d+)\/edit$/);
const storeMatch = (path) => path.match(/^\/store\/([\w-]+)$/);

export default function App() {
    const path = useRoute();

    let page = <Marketplace />;
    let title = 'UsedBike — Verified Second Hand Bikes';

    const edit = editMatch(path);
    const store = storeMatch(path);

    if (path === '/partner/login') {
        page = <PartnerLogin />;
        title = 'Partner Sign In — UsedBike';
    } else if (path === '/partner') {
        page = <PartnerDashboard />;
        title = 'Company Store — UsedBike';
    } else if (path === '/partner/vehicles/new') {
        page = <PartnerVehiclePage />;
        title = 'Add Vehicle — UsedBike';
    } else if (edit) {
        page = <PartnerVehiclePage vehicleId={edit[1]} />;
        title = 'Edit Vehicle — UsedBike';
    } else if (path.startsWith('/partner/')) {
        page = <PartnerDashboard />;
        title = 'Company Store — UsedBike';
    } else if (path === '/admin') {
        page = <AdminPanel />;
        title = 'Admin — UsedBike';
    } else if (adminCompanyVehicleNewMatch(path)) {
        const m = adminCompanyVehicleNewMatch(path);
        page = <AdminVehiclePage companyId={m[1]} />;
        title = 'Add Vehicle — UsedBike';
    } else if (adminCompanyVehicleEditMatch(path)) {
        const m = adminCompanyVehicleEditMatch(path);
        page = <AdminVehiclePage companyId={m[1]} vehicleId={m[2]} />;
        title = 'Edit Vehicle — UsedBike';
    } else if (adminCompanyVehiclesMatch(path)) {
        const m = adminCompanyVehiclesMatch(path);
        page = <AdminCompanyVehicles companyId={m[1]} />;
        title = 'Company Vehicles — UsedBike';
    } else if (store) {
        page = <CompanyStore slug={store[1]} />;
        title = 'Finance store — UsedBike';
    }

    useEffect(() => {
        document.title = title;
    }, [title]);

    return page;
}
