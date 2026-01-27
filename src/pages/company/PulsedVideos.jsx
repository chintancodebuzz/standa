import React, { useEffect, useState } from "react";
import axiosClient from "../../api/axiosClient";
import PageHeading from "../../components/PageHeading";
import Skeleton from "../../components/Skeleton";
import NoDataFound from "../../components/NoDataFound/NoDataFound";

const PulsedVideos = () => {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchVideos();
  }, []);

  const fetchVideos = async () => {
    try {
      setLoading(true);
      setError("");

      const res = await axiosClient.get("/videos/videolist");

      if (res?.data?.status) {
        setVideos(res.data.data || []);
      } else {
        setError("Failed to load videos");
      }
    } catch (err) {
      console.error("Video API Error:", err);
      setError("Server error. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  // Custom error retry component
  const ErrorRetry = () => (
    <div className="p-4 rounded-lg text-center mb-6 bg-red-100 text-[#1a1a1a]">
      <p>{error}</p>
      <button
        onClick={fetchVideos}
        className="mt-2 px-4 py-2 rounded text-sm font-semibold text-white bg-[#025a70] transition-all hover:opacity-90"
      >
        Retry
      </button>
    </div>
  );

  return (
    <section className="px-6 py-6">
      {/* ===== CLEAN TITLE (NO BACKGROUND) ===== */}
      <PageHeading title="Pulsed Videos" />

      {/* ===== ERROR ===== */}
      {!loading && error && <ErrorRetry />}

      {/* ===== LOADING (4-COLUMN RESPONSIVE SKELETON) ===== */}
      {loading && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          <Skeleton type="video-card" count={8} />
        </div>
      )}

      {/* ===== EMPTY STATE ===== */}
      {!loading && !error && videos.length === 0 && (
        <NoDataFound
          icon="mdi:video-outline"
          title="No Videos Available"
          description="No pulsed videos available at the moment"
          iconSize="64"
        >
          <button
            onClick={fetchVideos}
            className="mt-4 px-4 py-2 rounded text-sm font-semibold text-white bg-[#025a70] transition-all hover:opacity-90"
          >
            Refresh
          </button>
        </NoDataFound>
      )}

      {/* ===== VIDEO GRID (4 COLUMNS ON BIG SCREEN) ===== */}
      {!loading && !error && videos.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5">
          {videos.map((video) => (
            <div
              key={video._id}
              className="rounded-3xl overflow-hidden border border-gray-200 bg-white shadow-sm hover:shadow-md transition"
            >
              {/* ===== VIDEO PLAYER (REDUCED HEIGHT) ===== */}
              <div className="relative aspect-[16/10] bg-black">
                <video
                  src={video.url}
                  controls
                  preload="metadata"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* ===== VIDEO CONTENT (COMPACT) ===== */}
              <div className="p-3">
                <h3 className="font-medium text-text-primary text-sm mb-1 truncate">
                  {video.title || "Untitled Video"}
                </h3>

                <p className="text-[11px] text-text-secondary">
                  {video?.createdAt
                    ? new Date(video.createdAt).toLocaleDateString()
                    : "N/A"}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

export default PulsedVideos;