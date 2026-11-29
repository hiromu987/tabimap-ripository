import type { Trip } from "../types";
import ScreenHeader from "./ScreenHeader";
import { formatDateRange } from "../utils/date";
interface Props {
  trip: Trip;
  onBack: () => void;
  onOpenPost: (id: string) => void;
}
const AlbumScreen = ({ trip, onBack, onOpenPost }: Props) => (
  <div className="screen">
    <ScreenHeader title="旅行アルバム" onBack={onBack} />
    <div className="album-cover-card">
      <span className="album-doodle doodle-camera">▧</span>
      <span className="album-doodle doodle-plane">✈</span>
      <p className="album-kicker">OUR JOURNEY</p>
      <h1>
        {trip.name}
        <br />
        の思い出
      </h1>
      <p>{formatDateRange(trip.startDate, trip.endDate)}</p>
      <div className="album-collage">
        {trip.posts.length > 0
          ? trip.posts.slice(0, 4).map((post, index) => (
              <button
                type="button"
                className={`collage-photo collage-${index}`}
                key={post.id}
                onClick={() => onOpenPost(post.id)}
              >
                <img src={post.imageUrl} alt={post.title} />
              </button>
            ))
          : [0, 1, 2, 3].map((number) => (
              <div className="album-empty-photo" key={number} />
            ))}
      </div>
    </div>
    <section className="album-comments">
      <div className="section-title-row">
        <h2>みんなのコメント</h2>
        {trip.posts[0] && (
          <button
            type="button"
            className="link-button"
            onClick={() => onOpenPost(trip.posts[0].id)}
          >
            もっと見る ›
          </button>
        )}
      </div>
      <div className="album-comment-card">
        <img
          src={trip.members[1]?.avatarUrl || trip.members[0]?.avatarUrl}
          alt=""
        />
      </div>
    </section>
  </div>
);
export default AlbumScreen;
