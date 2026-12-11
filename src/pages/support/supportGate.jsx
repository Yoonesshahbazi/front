import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useUserAuth } from '../../context/UserAuthContext';
import { GenericPageSkeleton } from '../../components/PageSkeletons';

export function useSupportGate() {
  const { isAuthenticated, loading, flash } = useUserAuth();
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    if (loading || isAuthenticated) return;
    const next = `${location.pathname}${location.search}`;
    navigate(`/auth?next=${encodeURIComponent(next)}`, { replace: true });
  }, [loading, isAuthenticated, location.pathname, location.search, navigate]);

  return { isAuthenticated, loading, flash };
}

export function SupportLoading() {
  return (
    <div className="page support-page">
      <GenericPageSkeleton />
    </div>
  );
}
