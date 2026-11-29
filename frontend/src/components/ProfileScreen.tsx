import { useState } from "react";
import type { ChangeEvent } from "react";
import type { AppUser, Trip } from "../types";
import ScreenHeader from "./ScreenHeader";

interface Props {
  user: AppUser;
  trips: Trip[];
  onLogout: () => void;
  onBack: () => void;
  onChangeAvatar: (avatarUrl: string) => void;
}

const ProfileScreen = ({
  user,
  trips,
  onLogout,
  onBack,
  onChangeAvatar,
}: Props) => {
  const [isChanging, setIsChanging] = useState(false);

  const count = trips.reduce((total, trip) => total + trip.posts.length, 0);

  const handleAvatarChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];

    if (!file) {
      return;
    }

    if (!file.type.startsWith("image/")) {
      window.alert("画像ファイルを選択してください。");
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      window.alert("画像は2MB以下にしてください。");
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      if (typeof reader.result === "string") {
        onChangeAvatar(reader.result);
      }

      setIsChanging(false);
    };

    reader.readAsDataURL(file);
    event.target.value = "";
  };

  return (
    <div className="screen">
      <ScreenHeader title="マイページ" onBack={onBack} />

      <section className="profile-summary">
        <label className="profile-avatar-picker">
          <img
            className="profile-large-avatar"
            src={user.avatarUrl}
            alt="プロフィール画像"
          />

          <span>{isChanging ? "画像を選択中" : "画像を変更"}</span>

          <input
            type="file"
            accept="image/*"
            onClick={() => setIsChanging(true)}
            onChange={handleAvatarChange}
          />
        </label>

        <h1>{user.name}</h1>

        <p>{user.email}</p>

        <div className="profile-stats">
          <span>
            <strong>{count}</strong>
            <small>投稿数</small>
          </span>

          <span>
            <strong>{trips.length}</strong>
            <small>旅行数</small>
          </span>

          <span>
            <strong>0</strong>
            <small>獲得バッジ</small>
          </span>
        </div>
      </section>

      <section className="profile-section">
        <div className="section-title-row">
          <h2>バッジコレクション</h2>
        </div>

        <div className="empty-inline">
          旅行の記録が増えると、ここにバッジが表示されます。
        </div>
      </section>

      <section className="profile-menu">
        <button
          type="button"
          onClick={() => window.alert("設定は今後実装します。")}
        >
          <span>⚙</span>
          設定
          <b>›</b>
        </button>

        <button
          type="button"
          onClick={() => window.alert("ヘルプは今後実装します。")}
        >
          <span>ⓘ</span>
          ヘルプ・お問い合わせ
          <b>›</b>
        </button>

        <button type="button" onClick={onLogout}>
          <span>⇥</span>
          ログアウト
          <b>›</b>
        </button>
      </section>
    </div>
  );
};

export default ProfileScreen;
