import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import type { TripFormValues } from "../types";
import ScreenHeader from "./ScreenHeader";
interface Props {
  onBack: () => void;
  onCreate: (values: TripFormValues) => void;
}
const TripCreateScreen = ({ onBack, onCreate }: Props) => {
  const [name, setName] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [destinations, setDestinations] = useState("");
  const [description, setDescription] = useState("");
  const [coverImage, setCoverImage] = useState("");
  const chooseCover = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      window.alert("画像は2MB以下にしてください。");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => setCoverImage(String(reader.result || ""));
    reader.readAsDataURL(file);
  };
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (endDate < startDate) {
      window.alert("終了日は開始日以降に設定してください。");
      return;
    }
    onCreate({
      name: name.trim(),
      startDate,
      endDate,
      destinations,
      description,
      coverImage,
    });
  };
  return (
    <div className="screen">
      <ScreenHeader
        title="新しい旅行を作成"
        onBack={onBack}
        rightAction="作成"
        onRightAction={() => document.getElementById("trip-submit")?.click()}
      />
      <form className="trip-create-form" onSubmit={submit}>
        <label
          className="cover-picker"
          style={
            coverImage
              ? {
                  backgroundImage:
                    "linear-gradient(rgba(0,0,0,.08),rgba(0,0,0,.28)),url(" +
                    coverImage +
                    ")",
                }
              : undefined
          }
        >
          <input type="file" accept="image/*" onChange={chooseCover} />
          <span className="camera-icon">▣</span>
          <strong>
            {coverImage ? "カバー写真を変更" : "カバー写真を選択"}
          </strong>
        </label>
        <div className="form-section">
          <label htmlFor="trip-name">
            旅行名 <b>*</b>
          </label>
          <input
            id="trip-name"
            className="form-input"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>
        <div className="form-section">
          <label>
            旅行期間 <b>*</b>
          </label>
          <div className="date-range-fields">
            <input
              className="form-input"
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              required
            />
            <span>〜</span>
            <input
              className="form-input"
              type="date"
              min={startDate}
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              required
            />
          </div>
        </div>
        <div className="form-section">
          <label htmlFor="trip-destinations">
            旅行先 <b>*</b>
          </label>
          <div className="input-with-icon">
            <span>⌖</span>
            <input
              id="trip-destinations"
              className="form-input"
              value={destinations}
              onChange={(e) => setDestinations(e.target.value)}
              required
            />
          </div>
        </div>
        <div className="form-section">
          <label htmlFor="trip-description">この旅行について（任意）</label>
          <textarea
            id="trip-description"
            className="form-textarea"
            rows={3}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="例：美味しいものを食べに行く！"
          />
        </div>
        <button
          id="trip-submit"
          className="button-primary form-submit sticky-submit"
          type="submit"
        >
          旅行を作成する
        </button>
      </form>
    </div>
  );
};
export default TripCreateScreen;
