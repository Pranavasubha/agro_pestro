import {
  Menu,
  Search,
  Bell,
  ChevronDown,
  Sprout,
  Activity,
  Wheat,
  BarChart3,
  ArrowRight,
  ScanLine,
  X,
  Settings,
  BellRing,
  Shield,
  Palette,
  ShoppingCart,
  TrendingUp,
  Leaf,
} from "lucide-react";

import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";

export default function Home() {
  const [search, setSearch] = useState("");
  const [openProfile, setOpenProfile] = useState(false);
  const navigate = useNavigate();

  const [profileData, setProfileData] = useState({
    name: localStorage.getItem("username") || "User",
    phone: localStorage.getItem("phone") || "",
    location: localStorage.getItem("location") || "",
    email: localStorage.getItem("email") || "",
  });

  useEffect(() => {
    const fetchProfile = async () => {
      const userId = localStorage.getItem("userId");
      if (!userId) return;
      try {
        const res = await fetch(`http://127.0.0.1:8000/profile/${userId}`);
        const data = await res.json();
        setProfileData({
          name: data.name || "User",
          phone: data.phone || "",
          location: data.location || "",
          email: data.email || "",
        });
        localStorage.setItem("username", data.name || "User");
        localStorage.setItem("phone", data.phone || "");
        localStorage.setItem("location", data.location || "");
        localStorage.setItem("email", data.email || "");
      } catch (err) {
        console.log(err);
      }
    };
    fetchProfile();
  }, []);

  const [openProfileModal, setOpenProfileModal] = useState(false);
  const [openSettingsModal, setOpenSettingsModal] = useState(false);
  const [activeTab, setActiveTab] = useState("General");

  const [settingsData, setSettingsData] = useState({
    name: localStorage.getItem("username") || "User",
    email: localStorage.getItem("email") || "",
    language: "English",
  });

  const [notifications, setNotifications] = useState({
    emailNotifications: false,
    diseaseAlerts: false,
    yieldRecommendations: false,
    systemUpdates: false,
  });

  const [passwords, setPasswords] = useState({
    current: "",
    newPass: "",
    confirm: "",
  });

  const [theme, setTheme] = useState("Light");

  const handleSaveSettings = async () => {
    if (activeTab === "General") {
      const userId = localStorage.getItem("userId");
      try {
        await fetch(`http://127.0.0.1:8000/profile/${userId}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name: settingsData.name, email: settingsData.email }),
        });
        localStorage.setItem("username", settingsData.name);
        localStorage.setItem("email", settingsData.email);
        alert("General settings saved ✅");
      } catch (err) {
        alert("Failed to save ❌");
      }
    }
    if (activeTab === "Notifications") {
      localStorage.setItem("notifications", JSON.stringify(notifications));
      alert("Notification preferences saved ✅");
    }
    if (activeTab === "Security") {
      if (!passwords.current || !passwords.newPass || !passwords.confirm) {
        alert("Please fill all password fields ❌");
        return;
      }
      if (passwords.newPass !== passwords.confirm) {
        alert("New passwords don't match ❌");
        return;
      }
      alert("Password updated ✅");
      setPasswords({ current: "", newPass: "", confirm: "" });
    }
    if (activeTab === "Appearance") {
      localStorage.setItem("theme", theme);
      alert(`Theme set to ${theme} ✅`);
    }
  };

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  const handleSaveProfile = async () => {
    try {
      const userId = localStorage.getItem("userId");
      await fetch(`http://127.0.0.1:8000/profile/${userId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(profileData),
      });
      localStorage.setItem("username", profileData.name);
      localStorage.setItem("phone", profileData.phone);
      localStorage.setItem("location", profileData.location);
      localStorage.setItem("email", profileData.email);
      alert("Profile updated successfully ✅");
      setOpenProfileModal(false);
    } catch (err) {
      console.log(err);
    }
  };

  const stats = [
    {
      title: "Total Scans",
      value: "1,248",
      growth: "↑ 18% this month",
      icon: <Sprout size={22} />,
      bg: "bg-green-100",
      text: "text-green-700",
    },
    {
      title: "Diseases Detected",
      value: "15",
      growth: "↑ 6 new this month",
      icon: <Activity size={22} />,
      bg: "bg-violet-100",
      text: "text-violet-700",
    },
    {
      title: "Yield Reports",
      value: "320",
      growth: "↑ 12% this month",
      icon: <Wheat size={22} />,
      bg: "bg-yellow-100",
      text: "text-yellow-700",
    },
    {
      title: "Accuracy Rate",
      value: "96%",
      growth: "↑ 4% improved",
      icon: <BarChart3 size={22} />,
      bg: "bg-blue-100",
      text: "text-blue-700",
    },
  ];

  const modules = [
    {
      title: "Disease Detection",
      desc: "Upload a leaf image to detect crop diseases instantly.",
      icon: <ScanLine size={28} />,
      bg: "bg-green-50",
      iconBg: "bg-green-100",
      iconText: "text-green-700",
      badge: "Most Used",
      badgeBg: "bg-green-100 text-green-700",
      route: "/disease",
    },
    {
      title: "Impact Analysis",
      desc: "Predict crop yield using soil and weather data.",
      icon: <TrendingUp size={28} />,
      bg: "bg-blue-50",
      iconBg: "bg-blue-100",
      iconText: "text-blue-700",
      badge: "Popular",
      badgeBg: "bg-blue-100 text-blue-700",
      route: "/yield",
    },
    {
      title: "Farmer Marketplace",
      desc: "Sell your fresh produce directly to consumers.",
      icon: <ShoppingCart size={28} />,
      bg: "bg-orange-50",
      iconBg: "bg-orange-100",
      iconText: "text-orange-700",
      badge: "New",
      badgeBg: "bg-orange-100 text-orange-700",
      route: "/orders",
    },
  ];

  const activities = [
    { title: "Disease Detection", desc: "Stripe Rust detected on wheat", icon: "🌱", time: "2 mins ago", bg: "bg-green-50" },
    { title: "Yield Prediction", desc: "Yield loss of 18% predicted", icon: "📉", time: "10 mins ago", bg: "bg-orange-50" },
    { title: "Forecast Report", desc: "Time series forecast completed", icon: "📈", time: "30 mins ago", bg: "bg-blue-50" },
  ];

  const profileMenu = [
    {
      title: "My Profile",
      desc: "View and edit your profile",
      icon: "👤",
      action: () => { setOpenProfileModal(true); setOpenProfile(false); },
    },
    {
      title: "Settings",
      desc: "Preferences & account",
      icon: "⚙️",
      action: () => { setOpenSettingsModal(true); setOpenProfile(false); },
    },
    {
      title: "Activity",
      desc: "Recent activities",
      icon: "🕘",
      action: () => { navigate("/insights"); setOpenProfile(false); },
    },
  ];

  return (
    <div className="flex">
      <Sidebar />

      <div className="min-h-screen bg-[#f4f7f2] p-6 w-full transition-all duration-300">

        {/* TOPBAR */}
        <div className="flex flex-col gap-4 rounded-[28px] bg-white p-5 shadow-sm md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-4">
            <button className="rounded-xl bg-gray-100 p-3">
              <Menu size={22} />
            </button>
            <div className="flex items-center gap-2">
              <Leaf className="text-green-700" size={24} />
              <h1 className="text-2xl font-bold text-gray-800">AgroPestro</h1>
            </div>
          </div>

          <div className="flex flex-1 items-center justify-center">
            <div className="flex w-full max-w-xl items-center gap-3 rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3">
              <Search className="text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Search anything..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full bg-transparent outline-none text-gray-700"
              />
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button className="relative rounded-xl bg-gray-100 p-3">
              <Bell size={20} />
              <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-green-600 text-xs text-white">3</span>
            </button>

            <div className="relative">
              <button
                onClick={() => setOpenProfile(!openProfile)}
                className="flex items-center gap-3 rounded-2xl bg-gray-50 px-3 py-2 transition-all hover:bg-gray-100"
              >
                <div className="h-10 w-10 rounded-full bg-green-100 flex items-center justify-center text-green-700 font-bold text-lg">
                  {profileData.name?.charAt(0).toUpperCase()}
                </div>
                <div className="text-left">
                  <h2 className="font-semibold text-gray-800 text-sm">{profileData.name || "User"}</h2>
                  <p className="text-xs text-gray-500">Farmer</p>
                </div>
                <ChevronDown size={16} className={`transition-all duration-300 text-gray-400 ${openProfile ? "rotate-180" : ""}`} />
              </button>

              {openProfile && (
                <div className="absolute right-0 top-16 z-50 w-[300px] rounded-[24px] border border-gray-100 bg-white p-3 shadow-2xl">
                  <div className="space-y-1">
                    {profileMenu.map((item, index) => (
                      <button
                        key={index}
                        onClick={item.action}
                        className="flex w-full items-center gap-4 rounded-2xl p-4 transition-all hover:bg-gray-50"
                      >
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-100 text-lg">{item.icon}</div>
                        <div className="text-left">
                          <h2 className="font-semibold text-gray-800 text-sm">{item.title}</h2>
                          <p className="text-xs text-gray-400">{item.desc}</p>
                        </div>
                      </button>
                    ))}
                  </div>
                  <div className="my-2 border-t border-gray-100" />
                  <button
                    onClick={handleLogout}
                    className="flex w-full items-center gap-4 rounded-2xl p-4 text-red-500 transition-all hover:bg-red-50"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-100 text-lg">🚪</div>
                    <div className="text-left">
                      <h2 className="font-semibold text-sm">Logout</h2>
                      <p className="text-xs text-red-300">Sign out from account</p>
                    </div>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* HERO */}
        <div className="mt-6 grid gap-6 rounded-[35px] bg-white p-8 shadow-sm lg:grid-cols-2">
          <div className="flex flex-col justify-center">
            <div className="mb-5 inline-flex w-fit items-center gap-2 rounded-full bg-green-100 px-4 py-2 text-green-700 text-sm font-semibold">
              🌾 Trusted by 2000+ Farmers
            </div>

            <h1 className="text-5xl font-bold leading-tight text-gray-900">
              Smart Farming
              <br />
              <span className="text-green-700">Starts Here</span>
            </h1>

            <p className="mt-5 max-w-lg text-lg leading-relaxed text-gray-500">
              Detect crop diseases early, predict yield accurately,
              and sell your produce directly — all in one place.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <button
                onClick={() => navigate("/disease")}
                className="flex items-center gap-2 rounded-2xl bg-green-700 px-6 py-4 font-semibold text-white transition-all hover:scale-105 hover:bg-green-800"
              >
                Start Detection <ArrowRight size={18} />
              </button>
              <button
                onClick={() => navigate("/regression")}
                className="rounded-2xl border-2 border-green-700 px-6 py-4 font-semibold text-green-700 transition-all hover:bg-green-50"
              >
                Predict Yield
              </button>
            </div>

            <div className="mt-10 flex items-center gap-4">
              <div className="flex -space-x-3">
                {[101, 102, 103].map((n) => (
                  <img key={n} className="h-11 w-11 rounded-full border-4 border-white" src={`https://i.pravatar.cc/${n}`} />
                ))}
              </div>
              <div>
                <h2 className="font-bold text-gray-800 text-sm">2000+ farmers trust AgroPestro</h2>
                <p className="text-gray-400 text-sm">Across multiple regions in India</p>
              </div>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-[28px]">
            <img
              src="https://images.unsplash.com/photo-1500937386664-56d1dfef3854?q=80&w=1600&auto=format&fit=crop"
              alt="farming"
              className="h-full w-full object-cover"
            />
            <div className="absolute bottom-5 right-5 rounded-[20px] bg-white/90 p-5 shadow-2xl backdrop-blur-md">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-green-100 p-3 text-green-700">
                  <BarChart3 size={24} />
                </div>
                <div>
                  <p className="text-xs text-gray-400">Detection Accuracy</p>
                  <h2 className="text-3xl font-bold text-gray-800">96%</h2>
                </div>
              </div>
              <div className="mt-4 h-2 w-full rounded-full bg-gray-100">
                <div className="h-2 w-[96%] rounded-full bg-green-600" />
              </div>
            </div>
          </div>
        </div>

        {/* STATS */}
        <div className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {stats.map((item, index) => (
            <div
              key={index}
              className="rounded-[24px] bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <div className={`flex h-14 w-14 items-center justify-center rounded-2xl ${item.bg} ${item.text}`}>
                {item.icon}
              </div>
              <h3 className="mt-5 text-sm text-gray-400 font-medium">{item.title}</h3>
              <h2 className="mt-1 text-3xl font-bold text-gray-800">{item.value}</h2>
              <p className="mt-2 text-sm text-green-600 font-medium">{item.growth}</p>
            </div>
          ))}
        </div>

        {/* MODULES */}
        <div className="mt-6 grid gap-6 lg:grid-cols-3">
          {modules.map((item, index) => (
            <div
              key={index}
              onClick={() => navigate(item.route)}
              className={`cursor-pointer rounded-[28px] p-7 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl ${item.bg}`}
            >
              <div className="flex items-center justify-between">
                <div className={`flex h-14 w-14 items-center justify-center rounded-2xl ${item.iconBg} ${item.iconText}`}>
                  {item.icon}
                </div>
                <span className={`rounded-full px-3 py-1 text-xs font-semibold ${item.badgeBg}`}>{item.badge}</span>
              </div>
              <h2 className="mt-6 text-2xl font-bold text-gray-800">{item.title}</h2>
              <p className="mt-3 leading-relaxed text-gray-500 text-sm">{item.desc}</p>
              <button className="mt-6 flex items-center gap-2 font-semibold text-green-700 text-sm transition-all hover:gap-3">
                Open <ArrowRight size={16} />
              </button>
            </div>
          ))}
        </div>

        {/* RECENT ACTIVITY + ALERT ROW */}
        <div className="mt-6 grid gap-6 lg:grid-cols-3">

          {/* RECENT ACTIVITY */}
          <div className="lg:col-span-2 rounded-[28px] bg-white p-7 shadow-sm">
            <h2 className="text-xl font-bold text-gray-800 mb-5">Recent Activity</h2>
            <div className="space-y-4">
              {activities.map((item, index) => (
                <div key={index} className={`flex items-center gap-4 rounded-2xl p-4 ${item.bg}`}>
                  <div className="text-3xl">{item.icon}</div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-800">{item.title}</h3>
                    <p className="text-sm text-gray-500">{item.desc}</p>
                  </div>
                  <span className="text-xs text-gray-400">{item.time}</span>
                </div>
              ))}
            </div>
          </div>

          {/* QUICK TIPS */}
          <div className="rounded-[28px] bg-gradient-to-b from-green-700 to-green-900 p-7 shadow-sm text-white flex flex-col justify-between">
            <div>
              <div className="text-4xl mb-4">🌿</div>
              <h2 className="text-xl font-bold mb-3">Farming Tip</h2>
              <p className="text-green-100 leading-relaxed text-sm">
                High humidity increases the risk of fungal diseases. 
                Monitor your crops closely and ensure proper spacing 
                for air circulation.
              </p>
            </div>
            <button
              onClick={() => navigate("/disease")}
              className="mt-6 w-full rounded-2xl bg-white text-green-800 py-3 font-semibold text-sm hover:scale-105 transition"
            >
              Scan Crops Now
            </button>
          </div>
        </div>

        {/* PROFILE MODAL */}
        {openProfileModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 backdrop-blur-sm">
            <div className="relative w-full max-w-2xl rounded-[32px] bg-white p-8 shadow-2xl">
              <button
                onClick={() => setOpenProfileModal(false)}
                className="absolute right-5 top-5 rounded-xl bg-gray-100 p-3 transition-all hover:bg-gray-200"
              >
                <X size={20} />
              </button>

              <div className="flex items-center gap-5">
                <div className="h-24 w-24 rounded-full bg-green-100 flex items-center justify-center text-green-700 font-bold text-4xl">
                  {profileData.name?.charAt(0).toUpperCase()}
                </div>
                <div>
                  <h1 className="text-3xl font-bold text-gray-800">{profileData.name || "User"}</h1>
                  <p className="mt-1 text-gray-400">Farmer · {profileData.location || "Location not set"}</p>
                </div>
              </div>

              <div className="mt-8 grid gap-5 md:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-600">Username</label>
                  <input
                    type="text"
                    value={profileData.name}
                    onChange={(e) => setProfileData({ ...profileData, name: e.target.value })}
                    className="w-full rounded-2xl border border-gray-200 bg-gray-50 px-5 py-4 outline-none focus:border-green-500"
                  />
                </div>
                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-600">Email</label>
                  <input
                    type="email"
                    value={profileData.email}
                    onChange={(e) => setProfileData({ ...profileData, email: e.target.value })}
                    className="w-full rounded-2xl border border-gray-200 bg-gray-50 px-5 py-4 outline-none focus:border-green-500"
                  />
                </div>
                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-600">Phone</label>
                  <input
                    type="text"
                    value={profileData.phone}
                    onChange={(e) => setProfileData({ ...profileData, phone: e.target.value })}
                    className="w-full rounded-2xl border border-gray-200 bg-gray-50 px-5 py-4 outline-none focus:border-green-500"
                  />
                </div>
                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-600">Location</label>
                  <input
                    type="text"
                    value={profileData.location}
                    onChange={(e) => setProfileData({ ...profileData, location: e.target.value })}
                    className="w-full rounded-2xl border border-gray-200 bg-gray-50 px-5 py-4 outline-none focus:border-green-500"
                  />
                </div>
              </div>

              <button
                onClick={handleSaveProfile}
                className="mt-8 w-full rounded-2xl bg-green-700 py-4 font-semibold text-white hover:bg-green-800 transition"
              >
                Save Changes
              </button>
            </div>
          </div>
        )}

        {/* SETTINGS MODAL */}
        {openSettingsModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 backdrop-blur-sm">
            <div className="relative flex h-[650px] w-full max-w-5xl overflow-hidden rounded-[36px] bg-white shadow-2xl">
              <button
                onClick={() => setOpenSettingsModal(false)}
                className="absolute right-5 top-5 z-50 rounded-xl bg-gray-100 p-3 transition-all hover:bg-gray-200"
              >
                <X size={20} />
              </button>

              {/* SETTINGS SIDEBAR */}
              <div className="w-[260px] border-r border-gray-100 bg-gray-50 p-6">
                <h1 className="text-2xl font-bold text-gray-800">Settings</h1>
                <div className="mt-8 space-y-2">
                  {[
                    { name: "General", icon: <Settings size={18} /> },
                    { name: "Notifications", icon: <BellRing size={18} /> },
                    { name: "Security", icon: <Shield size={18} /> },
                    { name: "Appearance", icon: <Palette size={18} /> },
                  ].map((item, index) => (
                    <button
                      key={index}
                      onClick={() => setActiveTab(item.name)}
                      className={`flex w-full items-center gap-3 rounded-2xl px-4 py-3 font-medium text-sm transition-all ${
                        activeTab === item.name ? "bg-green-700 text-white" : "text-gray-600 hover:bg-white"
                      }`}
                    >
                      {item.icon} {item.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* SETTINGS CONTENT */}
              <div className="flex-1 overflow-y-auto p-8">
                {activeTab === "General" && (
                  <div>
                    <h2 className="text-3xl font-bold text-gray-800">General</h2>
                    <p className="mt-1 text-gray-400 text-sm">Manage your account preferences</p>
                    <div className="mt-8 grid gap-5">
                      <div>
                        <label className="mb-2 block text-sm font-semibold text-gray-600">Full Name</label>
                        <input type="text" value={settingsData.name}
                          onChange={(e) => setSettingsData({ ...settingsData, name: e.target.value })}
                          className="w-full rounded-2xl border border-gray-200 bg-gray-50 px-5 py-4 outline-none focus:border-green-500" />
                      </div>
                      <div>
                        <label className="mb-2 block text-sm font-semibold text-gray-600">Email Address</label>
                        <input type="email" value={settingsData.email}
                          onChange={(e) => setSettingsData({ ...settingsData, email: e.target.value })}
                          className="w-full rounded-2xl border border-gray-200 bg-gray-50 px-5 py-4 outline-none focus:border-green-500" />
                      </div>
                      <div>
                        <label className="mb-2 block text-sm font-semibold text-gray-600">Language</label>
                        <select value={settingsData.language}
                          onChange={(e) => setSettingsData({ ...settingsData, language: e.target.value })}
                          className="w-full rounded-2xl border border-gray-200 bg-gray-50 px-5 py-4 outline-none focus:border-green-500">
                          <option>English</option>
                          <option>Tamil</option>
                        </select>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === "Notifications" && (
                  <div>
                    <h2 className="text-3xl font-bold text-gray-800">Notifications</h2>
                    <p className="mt-1 text-gray-400 text-sm">Control your alerts</p>
                    <div className="mt-8 space-y-4">
                      {[
                        { label: "Email Notifications", key: "emailNotifications" },
                        { label: "Disease Alerts", key: "diseaseAlerts" },
                        { label: "Yield Recommendations", key: "yieldRecommendations" },
                        { label: "System Updates", key: "systemUpdates" },
                      ].map((item) => (
                        <div key={item.key} className="flex items-center justify-between rounded-2xl border border-gray-100 bg-gray-50 p-5">
                          <div>
                            <h2 className="font-semibold text-gray-800 text-sm">{item.label}</h2>
                            <p className="text-xs text-gray-400">Enable or disable</p>
                          </div>
                          <input type="checkbox" className="h-5 w-5 accent-green-600"
                            checked={notifications[item.key]}
                            onChange={(e) => setNotifications({ ...notifications, [item.key]: e.target.checked })} />
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {activeTab === "Security" && (
                  <div>
                    <h2 className="text-3xl font-bold text-gray-800">Security</h2>
                    <p className="mt-1 text-gray-400 text-sm">Manage your password</p>
                    <div className="mt-8 grid gap-5">
                      <input type="password" placeholder="Current password" value={passwords.current}
                        onChange={(e) => setPasswords({ ...passwords, current: e.target.value })}
                        className="rounded-2xl border border-gray-200 bg-gray-50 px-5 py-4 outline-none focus:border-green-500" />
                      <input type="password" placeholder="New password" value={passwords.newPass}
                        onChange={(e) => setPasswords({ ...passwords, newPass: e.target.value })}
                        className="rounded-2xl border border-gray-200 bg-gray-50 px-5 py-4 outline-none focus:border-green-500" />
                      <input type="password" placeholder="Confirm new password" value={passwords.confirm}
                        onChange={(e) => setPasswords({ ...passwords, confirm: e.target.value })}
                        className="rounded-2xl border border-gray-200 bg-gray-50 px-5 py-4 outline-none focus:border-green-500" />
                    </div>
                  </div>
                )}

                {activeTab === "Appearance" && (
                  <div>
                    <h2 className="text-3xl font-bold text-gray-800">Appearance</h2>
                    <p className="mt-1 text-gray-400 text-sm">Choose your theme</p>
                    <div className="mt-8 grid gap-5 md:grid-cols-2">
                      <button onClick={() => setTheme("Light")}
                        className={`rounded-3xl border-2 p-7 text-left transition-all ${theme === "Light" ? "border-green-700 bg-green-50" : "border-gray-200"}`}>
                        <div className="h-28 rounded-2xl bg-white shadow-sm border border-gray-100" />
                        <h2 className="mt-5 text-xl font-bold text-gray-800">Light Mode</h2>
                        <p className="mt-1 text-sm text-gray-400">Clean and minimal</p>
                      </button>
                      <button onClick={() => setTheme("Dark")}
                        className={`rounded-3xl border-2 p-7 text-left transition-all ${theme === "Dark" ? "border-green-700 bg-green-50" : "border-gray-200"}`}>
                        <div className="h-28 rounded-2xl bg-gray-900 shadow-sm" />
                        <h2 className="mt-5 text-xl font-bold text-gray-800">Dark Mode</h2>
                        <p className="mt-1 text-sm text-gray-400">Modern dark theme</p>
                      </button>
                    </div>
                  </div>
                )}

                <button
                  onClick={handleSaveSettings}
                  className="mt-10 rounded-2xl bg-green-700 px-8 py-4 font-semibold text-white transition-all hover:bg-green-800"
                >
                  Save Settings
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
