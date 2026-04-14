import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { getProfile } from "../services/api";

function DashboardPage() {
  const { user } = useAuth();
  const [profile, setProfile] = useState(user);
  const [loading, setLoading] = useState(!user);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        setLoading(true);
        const data = await getProfile();
        setProfile(data);
      } catch (apiError) {
        setError(apiError.response?.data?.message || "Unable to load profile.");
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  return (
    <section className="space-y-6">
      <div className="border-b border-stone-200 pb-6">
        <p className="text-sm uppercase tracking-[0.22em] text-amber-700">Your space</p>
        <h1 className="mt-3 font-display text-4xl text-amber-900">Dashboard</h1>
        <p className="mt-3 max-w-2xl text-stone-600">Welcome back. Everything important is in one place.</p>
      </div>

      {loading ? (
        <div className="rounded-2xl border border-stone-200 bg-white p-6 text-stone-700">
          Loading profile details...
        </div>
      ) : error ? (
        <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-red-700">{error}</div>
      ) : (
        <div className="space-y-6">
          <div className="grid gap-4 md:grid-cols-3">
            <div className="rounded-2xl bg-[#fff7ec] p-5">
              <p className="text-sm text-stone-500">Member</p>
              <p className="mt-2 text-xl font-semibold text-amber-900">{profile?.name}</p>
            </div>
            <div className="rounded-2xl bg-stone-50 p-5">
              <p className="text-sm text-stone-500">Email</p>
              <p className="mt-2 text-xl font-semibold text-amber-900">{profile?.email}</p>
            </div>
            <div className="rounded-2xl bg-stone-50 p-5">
              <p className="text-sm text-stone-500">Joined</p>
              <p className="mt-2 text-xl font-semibold text-amber-900">
                {profile?.createdAt ? new Date(profile.createdAt).toLocaleDateString() : "N/A"}
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-stone-200 bg-white p-6">
            <h2 className="text-xl font-semibold text-amber-900">Profile details</h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl bg-stone-50 p-4">
                <p className="text-sm text-stone-500">Name</p>
                <p className="mt-1 text-lg text-amber-900">{profile?.name}</p>
              </div>
              <div className="rounded-xl bg-stone-50 p-4">
                <p className="text-sm text-stone-500">Email</p>
                <p className="mt-1 text-lg text-amber-900">{profile?.email}</p>
              </div>
              <div className="rounded-xl bg-stone-50 p-4 sm:col-span-2">
                <p className="text-sm text-stone-500">User ID</p>
                <p className="mt-1 break-all text-lg text-amber-900">{profile?._id || profile?.id}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default DashboardPage;
