import { useEffect, useState } from 'react';
import { api, errorMessage } from '../lib/api.js';
import { signOut, useSession } from '../lib/session.js';
import { Link, navigate } from '../lib/router.jsx';
import VehicleForm from '../components/portal/VehicleForm.jsx';
import { Alert, PortalShell } from '../components/portal/ui.jsx';
import { ChevronLeftIcon } from '../components/bike/icons.jsx';

export default function AdminVehiclePage({ companyId, vehicleId = null }) {
    const { loading, user } = useSession();
    const [vehicle, setVehicle] = useState(null);
    const [company, setCompany] = useState(null);
    const [error, setError] = useState('');
    const [ready, setReady] = useState(!vehicleId);

    useEffect(() => {
        if (loading) return;

        if (!user) {
            navigate('/partner/login', { replace: true });
            return;
        }

        if (user.role !== 'admin') {
            navigate('/partner', { replace: true });
            return;
        }

        api.get('/admin/companies')
            .then(({ data }) => {
                const found = (data.companies || []).find((c) => String(c.id) === String(companyId));
                setCompany(found || null);
            })
            .catch(() => {});

        if (!vehicleId) return;

        api.get(`/admin/companies/${companyId}/vehicles/${vehicleId}`)
            .then(({ data }) => setVehicle(data.vehicle))
            .catch((problem) => setError(errorMessage(problem)))
            .finally(() => setReady(true));
    }, [loading, user, companyId, vehicleId]);

    const onSignOut = async () => {
        await signOut();
        navigate('/partner/login', { replace: true });
    };

    if (loading || !ready) {
        return <div className="grid min-h-screen place-items-center bg-[#fffdf5] text-sm text-[#71717a]">Loading…</div>;
    }

    const onSaved = () => navigate(`/admin/companies/${companyId}/vehicles`);

    return (
        <PortalShell subtitle="Admin console" user={user} onSignOut={onSignOut}>
            <Link
                to={`/admin/companies/${companyId}/vehicles`}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#71717a] transition hover:text-[#1a1a1a]"
            >
                <ChevronLeftIcon className="h-4 w-4" />
                Back to vehicles
            </Link>

            <div className="mt-2 flex flex-wrap items-end justify-between gap-2">
                <div>
                    <h1 className="text-xl font-extrabold text-[#1a1a1a]">
                        {vehicleId ? 'Edit vehicle' : 'Add new vehicle'}
                    </h1>
                    <p className="mt-0.5 text-xs text-[#71717a]">
                        {vehicleId
                            ? 'Change the details, photos or finance rate. The website updates at once.'
                            : 'Add photos and details. The vehicle shows on the 2nd Vehicle website.'}
                    </p>
                </div>
            </div>

            {error && !vehicle ? (
                <div className="mt-4">
                    <Alert>{error}</Alert>
                </div>
            ) : (
                <div className="mt-4 max-w-4xl">
                    <VehicleForm
                        vehicle={vehicle}
                        submitUrl={vehicleId
                            ? `/admin/companies/${companyId}/vehicles/${vehicleId}`
                            : `/admin/companies/${companyId}/vehicles`}
                        defaultLocation={company?.city ?? ''}
                        onSaved={onSaved}
                        onCancel={onSaved}
                    />
                </div>
            )}
        </PortalShell>
    );
}
