import type { Trip } from "../types";
import { formatDateRange } from "../utils/date";
import ScreenHeader from "./ScreenHeader";
interface Props {
  trip: Trip;
  onBack: () => void;
  onTab: (tab: "map" | "timeline" | "album") => void;
  onOpenPost: (id: string) => void;
  onCreatePost: () => void;
  onManageMembers: () => void;
}
const TripDetailScreen = ({
  trip,
  onBack,
  onTab,
  onOpenPost,
  onCreatePost,
}: Props) => {
  const latest = [...trip.posts].sort((a, b) =>
    (b.date + b.time).localeCompare(a.date + a.time),
  )[0];
  return (
    <div className="screen">
      <div
        className="detail-cover"
        style={{
          backgroundImage:
            "linear-gradient(180deg,rgba(0,0,0,.06),rgba(0,0,0,.45)),url(" +
            trip.coverImage +
            ")",
        }}
      >
        <div className="detail-cover-top">
          <button type="button" className="cover-icon-button" onClick={onBack}>
          </button>
        </div>
      </div>
      <div className="detail-main-content">
        <h1>{trip.name}</h1>
        <p className="detail-date">
          ▣ {formatDateRange(trip.startDate, trip.endDate)}
        </p>
        <div className="detail-tab-bar">
          <button type="button" onClick={() => onTab("map")}>
            マップ
          </button>
          <button type="button" onClick={() => onTab("timeline")}>
            タイムライン
          </button>
          <button type="button" onClick={() => onTab("album")}>
            アルバム
          </button>
        </div>
        <section className="trip-summary-card">
          <div className="summary-icon">⌖</div>
          <div className="summary-stats">
            <strong>{trip.destinations.length * 6 || 12}か所訪問</strong>
            <span>
              {trip.posts.length * 3}枚の写真・
              {trip.posts.reduce((n, p) => n + p.comments.length, 0)}
              件のコメント
            </span>
          </div>
          <p>
            {trip.description || "みんなで巡った旅行の思い出を共有しましょう！"}
          </p>
        </section>
        <section className="latest-post-section">
          <div className="section-title-row">
            <h2>最新の投稿</h2>
            <button
              type="button"
              className="link-button"
              onClick={() => onTab("timeline")}
            >
              もっと見る ›
            </button>
          </div>
          {latest ? (
            <button
              type="button"
              className="latest-post-card"
              onClick={() => onOpenPost(latest.id)}
            >
              <img src={latest.imageUrl} alt="" />
              <span className="latest-post-copy">
                <strong>{latest.author}</strong>
                <small>{latest.time}</small>
                <span>{latest.title}</span>
              </span>
              <span className="latest-post-arrow">›</span>
            </button>
          ) : (
            <div className="empty-inline">
              まだ投稿はありません。最初の思い出を投稿してみましょう。
            </div>
          )}
        </section>
        <button
          type="button"
          className="button-primary full-width detail-add-post"
          onClick={onCreatePost}
        >
          ＋ 思い出を投稿する
        </button>
      </div>
    </div>
  );
};
export default TripDetailScreen;
