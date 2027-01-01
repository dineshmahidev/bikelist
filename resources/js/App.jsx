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

const categoryRoutes = {
    '/cars': { category: 'cars', title: 'Cars — 2nd Vehicle' },
    '/bikes': { category: 'bikes', title: 'Bikes — 2nd Vehicle' },
    '/scooters': { category: 'scooters', title: 'Scooters — 2nd Vehicle' },
    '/ev': { category: 'ev', title: 'EV Bikes — 2nd Vehicle' },
};

export default function App() {
    const path = useRoute();

    const categoryRoute = categoryRoutes[path];
    let page = <Marketplace routeCategory={categoryRoute?.category ?? ''} />;
    let title = categoryRoute?.title ?? '2nd Vehicle — Verified Second Hand Bikes';

    const edit = editMatch(path);
    const store = storeMatch(path);

    if (path === '/partner/login') {
        page = <PartnerLogin />;
        title = 'Partner Sign In — 2nd Vehicle';
    } else if (path === '/partner') {
        page = <PartnerDashboard />;
        title = 'Company Store — 2nd Vehicle';
    } else if (path === '/partner/vehicles/new') {
        page = <PartnerVehiclePage />;
        title = 'Add Vehicle — 2nd Vehicle';
    } else if (edit) {
        page = <PartnerVehiclePage vehicleId={edit[1]} />;
        title = 'Edit Vehicle — 2nd Vehicle';
    } else if (path.startsWith('/partner/')) {
        page = <PartnerDashboard />;
        title = 'Company Store — 2nd Vehicle';
    } else if (path === '/admin') {
        page = <AdminPanel />;
        title = 'Admin — 2nd Vehicle';
    } else if (adminCompanyVehicleNewMatch(path)) {
        const m = adminCompanyVehicleNewMatch(path);
        page = <AdminVehiclePage companyId={m[1]} />;
        title = 'Add Vehicle — 2nd Vehicle';
    } else if (adminCompanyVehicleEditMatch(path)) {
        const m = adminCompanyVehicleEditMatch(path);
        page = <AdminVehiclePage companyId={m[1]} vehicleId={m[2]} />;
        title = 'Edit Vehicle — 2nd Vehicle';
    } else if (adminCompanyVehiclesMatch(path)) {
        const m = adminCompanyVehiclesMatch(path);
        page = <AdminCompanyVehicles companyId={m[1]} />;
        title = 'Company Vehicles — 2nd Vehicle';
    } else if (store) {
        page = <CompanyStore slug={store[1]} />;
        title = 'Finance store — 2nd Vehicle';
    }

    useEffect(() => {
        document.title = title;
    }, [title]);

    return page;
}
