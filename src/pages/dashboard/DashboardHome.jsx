import { useMemo, useState } from 'react';
import { useUserAuth } from '../../context/UserAuthContext';
import SolarIcon from '../../components/SolarIconAll';
import { buildInviteUrl, shareInviteLink } from '../../utils/referral';

function toFaDigits(value) {
  return String(value ?? '').replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[Number(d)]);
}

export default function DashboardHome() {
  const { user, flash } = useUserAuth();
  const [busyShare, setBusyShare] = useState(false);

  const inviteUrl = useMemo(
    () => buildInviteUrl(user?.referralCode || user?.referral_code),
    [user],
  );
  const invites = user?.successfulInvites ?? user?.successful_invites ?? 0;
  const phone = user?.phone || '';
  const avatar = user?.avatar || '/avatars/avatar-01.png';
  const displayName =
    [user?.firstName || user?.first_name, user?.lastName || user?.last_name]
      .filter(Boolean)
      .join(' ') || user?.username;

  const onInvite = async () => {
    if (busyShare) return;
    setBusyShare(true);
    flash('در حال آماده‌سازی لینک دعوت…', 'pending');
    try {
      const result = await shareInviteLink({
        url: inviteUrl,
        title: 'دعوت به Coremega',
        text: 'با این لینک تو Coremega ثبت‌نام کن و قیمت اکانت قانونی بازی‌ها را مقایسه کن:',
      });
      if (result.method === 'clipboard') {
        flash('لینک دعوت کپی شد.', 'success');
      } else if (result.method === 'share') {
        flash('لینک دعوت ارسال شد.', 'success');
      } else if (result.method === 'none') {
        flash('لینک دعوت آماده است.', 'info');
      }
    } catch {
      flash('اشتراک‌گذاری لینک ممکن نشد.', 'error');
    } finally {
      setBusyShare(false);
    }
  };

  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(inviteUrl);
      flash('لینک دعوت کپی شد.', 'success');
    } catch {
      flash('کپی لینک ممکن نشد.', 'error');
    }
  };

  return (
    <div className="dash-home">
      <section className="dash-profile-card">
        <div className="dash-profile-body">
          <div className="dash-profile-meta">
            <p className="dash-profile-name">{displayName || user?.username}</p>
            <p className="dash-profile-user">@{user?.username}</p>
            {phone ? <p className="dash-profile-phone">{toFaDigits(phone)}</p> : null}
          </div>
          <div className="dash-avatar-ring">
            <img src={avatar} alt="" className="dash-avatar" width={80} height={80} />
          </div>
        </div>
      </section>

      <section className="dash-invite-card">
        <div className="dash-invite-head">
          <span className="dash-invite-icon" aria-hidden="true">
            <SolarIcon name="invite" active size={20} />
          </span>
          <div>
            <h2>دعوت از دوستان</h2>
            <p className="muted">با لینک اختصاصی‌ات دوستانت را بیاور.</p>
          </div>
        </div>

        <div className="dash-invite-stats">
          <span className="dash-invite-count">{toFaDigits(invites)}</span>
          <span className="muted">دعوت موفق</span>
        </div>

        <div className="dash-invite-link-row">
          <p className="dash-invite-link" dir="ltr">
            {inviteUrl}
          </p>
          <button
            type="button"
            className="btn-ghost dash-invite-copy"
            onClick={onCopy}
            aria-label="کپی لینک دعوت"
            title="کپی"
          >
            <SolarIcon name="copy" size={20} />
          </button>
        </div>

        <button
          type="button"
          className="btn-accent dash-invite-btn"
          onClick={onInvite}
          disabled={busyShare}
        >
          <SolarIcon name="invite" active size={18} />
          <span>{busyShare ? 'لطفاً صبر کنید…' : 'دعوت از دوستان'}</span>
        </button>
      </section>
    </div>
  );
}
