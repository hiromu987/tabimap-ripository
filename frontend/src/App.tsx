import { useEffect, useMemo, useState } from "react";
import type {
  AppUser,
  BottomTab,
  PostFormValues,
  Screen,
  Trip,
  TripFormValues,
  TravelComment,
  TravelPost,
} from "./types";
import { demoUser } from "./data/mockData";
import { loadTrips, saveTrips, loadUser, saveUser } from "./utils/storage";
import { createId } from "./utils/date";
import { loadTrips, saveTrips } from "./utils/storage";
import AlbumScreen from "./components/Album";
import { LoginScreen, RegisterScreen } from "./components/Login";
import BottomNavigation from "./components/BottomNavigation";
import HomeScreen from "./components/Home";
import MapScreen from "./components/Map";
import TripCreateScreen from "./components/TripCreate";
import TripDetailScreen from "./components/TripDetail";
import "./css/style.css";

const App = () => {
  const [screen, setScreen] = useState<Screen>(() =>
    loadUser() ? "home" : "login",
  );

  const [user, setUser] = useState<AppUser | null>(() => loadUser());

  const [trips, setTrips] = useState<Trip[]>(loadTrips);

  const [selectedTripId, setSelectedTripId] = useState<string | null>(null);

  const [selectedPostId, setSelectedPostId] = useState<string | null>(null);

  useEffect(() => {
    saveTrips(trips);
  }, [trips]);

  useEffect(() => {
    saveUser(user);
  }, [user]);

  const selectedTrip = useMemo(
    () =>
      trips.find((trip) => trip.id === selectedTripId) ||
      trips.find((trip) => trip.isActive) ||
      trips[0] ||
      null,
    [trips, selectedTripId],
  );

  const selectedPost = useMemo(
    () =>
      selectedTrip?.posts.find((post) => post.id === selectedPostId) ||
      selectedTrip?.posts[0],
    [selectedTrip, selectedPostId],
  );
  const login = (email: string) => {
    const rawName = email.split("@")[0].replace(/[._-]/g, " ") || demoUser.name;
    setUser({
      ...demoUser,
      email,
      name: rawName === "guest" ? "たびのすけ" : rawName,
    });
    setScreen("home");
  };
  const guest = () => {
    setUser(demoUser);
    setScreen("home");
  };
  const register = (name: string, email: string) => {
    setUser({ ...demoUser, id: createId(), name, email });
    setScreen("home");
  };
  const logout = () => {
    setUser(null);
    setScreen("login");
  };
  const createTrip = (values: TripFormValues) => {
    const trip: Trip = {
      id: createId(),
      name: values.name,
      startDate: values.startDate,
      endDate: values.endDate,
      destinations: values.destinations
        .split(/[、・,]/)
        .map((value) => value.trim())
        .filter(Boolean),
      description: values.description,
      coverImage: values.coverImage,
      isActive: true,
      posts: [],
    };

    setTrips((current) => [
      trip,
      ...current.map((item) => ({
        ...item,
        isActive: false,
      })),
    ]);

    setSelectedTripId(trip.id);
    setScreen("trip-detail");
  };
  const createPost = (values: PostFormValues) => {
    if (!selectedTrip) {
      return;
    }

    const post: TravelPost = {
      id: createId(),
      ...values,
      author: user?.name || demoUser.name,
      avatarUrl: user?.avatarUrl || demoUser.avatarUrl,
      likes: 0,
      likedByMe: false,
      comments: [],
    };

    setTrips((current) =>
      current.map((trip) =>
        trip.id === selectedTrip.id
          ? {
              ...trip,
              posts: [post, ...trip.posts],
            }
          : trip,
      ),
    );

    setSelectedPostId(post.id);
    setScreen("comment-detail");
  };
  const toggleLike = () => {
    if (!selectedPost) return;
    setTrips((current) =>
      current.map((t) =>
        t.id !== selectedTripId
          ? t
          : {
              ...t,
              posts: t.posts.map((p) =>
                p.id !== selectedPost.id
                  ? p
                  : {
                      ...p,
                      likedByMe: !p.likedByMe,
                      likes: p.likes + (p.likedByMe ? -1 : 1),
                    },
              ),
            },
      ),
    );
  };
  const addComment = (message: string) => {
    if (!selectedPost) return;
    const comment: TravelComment = {
      id: createId(),
      author: user?.name || demoUser.name,
      avatarUrl: user?.avatarUrl || demoUser.avatarUrl,
      message,
      createdAt: "たった今",
    };
    setTrips((current) =>
      current.map((t) =>
        t.id !== selectedTripId
          ? t
          : {
              ...t,
              posts: t.posts.map((p) =>
                p.id !== selectedPost.id
                  ? p
                  : { ...p, comments: [...p.comments, comment] },
              ),
            },
      ),
    );
  };
  const openPost = (id: string) => {
    setSelectedPostId(id);
    setScreen("comment-detail");
  };
  const navigate = (tab: BottomTab) => {
    if (tab === "home") {
      setScreen("home");
    }

    if (tab === "create") {
      if (!selectedTrip) {
        setScreen("trip-create");
        return;
      }

      setSelectedTripId(selectedTrip.id);
      setScreen("post-create");
    }

    if (tab === "album") {
      setScreen("album");
    }

    if (tab === "profile") {
      setScreen("profile");
    }
  };
  const activeTab: BottomTab =
    screen === "map"
      ? "map"
      : screen === "post-create"
        ? "create"
        : screen === "album"
          ? "album"
          : screen === "profile"
            ? "profile"
            : "home";
  let content;
  if (screen === "home")
    content = (
      <HomeScreen
        userName={user?.name || demoUser.name}
        avatarUrl={user?.avatarUrl || demoUser.avatarUrl}
        trips={trips}
        onOpenTrip={(id) => {
          setSelectedTripId(id);
          setScreen("trip-detail");
        }}
        onCreateTrip={() => setScreen("trip-create")}
        onOpenProfile={() => setScreen("profile")}
      />
    );
  else if (screen === "trip-create")
    content = (
      <TripCreateScreen
        onBack={() => setScreen("home")}
        onCreate={createTrip}
      />
    );
  else if (screen === "trip-detail")
    content = (
      <TripDetailScreen
        trip={selectedTrip}
        onBack={() => setScreen("home")}
        onTab={(tab) => setScreen(tab)}
        onOpenPost={openPost}
        onCreatePost={() => setScreen("post-create")}
        onManageMembers={() =>
          window.alert("メンバー管理はバックエンド接続後に実装します。")
        }
      />
    );
  else if (screen === "map")
    content = (
      <MapScreen
        trip={selectedTrip}
        onBack={() => setScreen("trip-detail")}
        onOpenPost={openPost}
      />
    );
  else if (screen === "album")
    content = (
      <AlbumScreen
        trip={selectedTrip}
        onBack={() => setScreen("trip-detail")}
        onOpenPost={openPost}
      />
    );
  else if (screen === "profile")
    content = (
      <ProfileScreen
        user={user || demoUser}
        trips={trips}
        onBack={() => setScreen("home")}
        onLogout={logout}
        onChangeAvatar={(avatarUrl) => {
          setUser((current) => (current ? { ...current, avatarUrl } : current));
        }}
      />
    );
  else
    content = (
      <HomeScreen
        userName={user?.name || demoUser.name}
        avatarUrl={user?.avatarUrl || demoUser.avatarUrl}
        trips={trips}
        onOpenTrip={(id) => {
          setSelectedTripId(id);
          setScreen("trip-detail");
        }}
        onCreateTrip={() => setScreen("trip-create")}
        onOpenProfile={() => setScreen("profile")}
      />
    );
  if (screen === "login")
    return (
      <div className="app-frame">
        <LoginScreen
          onLogin={login}
          onRegister={() => setScreen("register")}
          onGuest={guest}
        />
      </div>
    );
  if (screen === "register")
    return (
      <div className="app-frame">
        <RegisterScreen onBack={() => setScreen("login")} onSubmit={register} />
      </div>
    );
  const hideNavigation =
    screen === "trip-create" ||
    screen === "trip-detail" ||
    screen === "post-create" ||
    screen === "comment-detail";
  return (
    <div className="app-frame">
      <div className="app-page-content">{content}</div>
      {!hideNavigation && (
        <BottomNavigation activeTab={activeTab} onNavigate={navigate} />
      )}
    </div>
  );
};
export default App;
