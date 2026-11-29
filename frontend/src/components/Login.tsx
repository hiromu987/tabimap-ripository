interface LoginProps {
  onLogin: (email: string) => void;
  onRegister: () => void;
  onGuest: () => void;
}

export const LoginScreen = ({
  onLogin,
  onRegister,
  onGuest,
}: LoginProps) => {
  return (
    <main className="auth-screen">
      <div className="auth-cover">
        <div className="auth-cover-scrim" />

        <div className="auth-brand">
          <BrandLogo inverse />
          <p>みんなの旅を、ずっと。</p>
        </div>
      </div>

      <section className="auth-card">
        <h1 className="sr-only">TripMemo ログイン</h1>

        <button
          type="button"
          className="button-primary auth-main-button"
          onClick={() => onLogin("guest@tripmemo.local")}
        >
          ログイン
        </button>

        <button
          type="button"
          className="button-secondary auth-main-button"
          onClick={onRegister}
        >
          新規登録
        </button>

        <button
          type="button"
          className="guest-login-button"
          onClick={onGuest}
        >
          ゲストで始める
        </button>
      </section>

      <p className="auth-footnote">
        旅の記録を、仲間と一緒に。
      </p>
    </main>
  );
};