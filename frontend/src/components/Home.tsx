import type { Trip } from "../types";
import { formatDateRange } from "../utils/date";
import BrandLogo from "./BrandLogo";
interface Props {
  userName: string;
  avatarUrl: string;
  trips: Trip[];
  onOpenTrip: (id: string) => void;
  onCreateTrip: () => void;
  onOpenProfile: () => void;
}

const HomeScreen = ({
  userName,
  avatarUrl,
  trips,
  onOpenTrip,
  onCreateTrip,
  onOpenProfile,
}: Props) => {
  const active = trips.find((t) => t.isActive) || trips[0];
  const past = trips.filter((t) => t.id !== active?.id);
  return (
    <div className="screen">
      <header className="home-header">
        <BrandLogo />
        <button
          type="button"
          className="header-icon-button notification-button"
          aria-label="通知"
          onClick={() => window.alert("新しいお知らせはありません。")}
        >
          <svg
            className="notification-bell"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" />
            <path d="M10 21h4" />
          </svg>
          <i />
        </button>
      </header>
      <button type="button" className="greeting-row" onClick={onOpenProfile}>
        <img src={avatarUrl} alt="プロフィール画像" />

        <span>
          <small>こんにちは！</small>
          <strong>{userName}さん 👋</strong>
        </span>

        <span className="greeting-chevron">›</span>
      </button>
      <section className="home-section">
        <div className="section-title-row">
          <h2>参加中の旅行</h2>
          <button className="link-button" type="button" onClick={onCreateTrip}>
            旅行を作成 ＋
          </button>
        </div>
        {active ? (
          <button
            type="button"
            className="featured-trip-card"
            onClick={() => onOpenTrip(active.id)}
          >
            <img src={active.coverImage} alt="" />
            <span className="featured-trip-shade" />
            <span className="featured-trip-copy">
              <strong>{active.name}</strong>
              <span>{formatDateRange(active.startDate, active.endDate)}</span>
            </span>
            <span className="trip-card-arrow">›</span>
          </button>
        ) : (
          <button
            className="empty-trip-card"
            type="button"
            onClick={onCreateTrip}
          >
            ＋ 最初の旅行を作成する
          </button>
        )}
      </section>
      <section className="home-section past-section">
        <div className="section-title-row">
          <h2>過去の旅行</h2>
          <button type="button" className="link-button" onClick={onCreateTrip}>
            もっと見る ›
          </button>
        </div>
        <div className="past-trip-grid">
          {past.map((trip) => (
            <button
              key={trip.id}
              type="button"
              className="past-trip-card"
              onClick={() => onOpenTrip(trip.id)}
            >
              <img src={trip.coverImage} alt="" />
              <strong>{trip.name}</strong>
              <span>{formatDateRange(trip.startDate, trip.endDate)}</span>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
};
export default HomeScreen;
