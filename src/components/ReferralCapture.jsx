import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { captureReferralFromSearch } from '../utils/referral';

/** Persist ?ref= from any landing URL for later registration attribution. */
export default function ReferralCapture() {
  const { search } = useLocation();
  useEffect(() => {
    captureReferralFromSearch(search);
  }, [search]);
  return null;
}
