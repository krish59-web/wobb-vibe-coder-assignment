import { useNavigate } from "react-router-dom";
import type { Platform, UserProfileSummary } from "@/types";
import { VerifiedBadge } from "./VerifiedBadge";
import { useShortlistStore } from "@/store/shortlistStore";

interface ProfileCardProps {
  profile: UserProfileSummary;
  platform: Platform;
  searchQuery: string;
  onProfileClick?: (username: string) => void;
}

function formatFollowersLocal(count: number) {
  if (count >= 1000000) return (count / 1000000).toFixed(1) + "M followers";
  if (count >= 1000) return (count / 1000).toFixed(0) + "K followers";
  return count + " followers";
}

export function ProfileCard({
  profile,
  platform,
  searchQuery,
  onProfileClick,
}: ProfileCardProps) {
  const navigate = useNavigate();
  const { addProfile, selectedProfiles } = useShortlistStore();

const isAdded = selectedProfiles.some(
  (p) => p.username === profile.username
);

  const handleClick = () => {
    if (onProfileClick) onProfileClick(profile.username);
    navigate(`/profile/${profile.username}?platform=${platform}`);
  };

  return (
    <div
      onClick={handleClick}
      className="flex items-center gap-4 p-5 bg-white rounded-xl shadow hover:shadow-lg transition-all duration-300 cursor-pointer mb-4 w-full"
      data-search={searchQuery}
    >
      <img src={profile.picture}
  className="w-16 h-16 rounded-full border-2 border-blue-500"/>
      <div className="text-left flex-1">
        <div className="font-bold text-lg">
          @{profile.username}
          <VerifiedBadge verified={profile.is_verified} />
        </div>
        <div className="text-sm text-gray-600">{profile.fullname}</div>
        <div className="text-sm text-gray-500">{formatFollowersLocal(profile.followers)}</div>
      </div>
      {/* TODO: candidates must implement Add to List feature */}
      {/* TODO: candidates must implement Add to List feature */}
      <button
  onClick={(e) => {
    e.stopPropagation();
    addProfile(profile);
  }}
  disabled={isAdded}
  className={`w-28 py-2 text-sm rounded font-medium ${
    isAdded
      ? "bg-green-600 text-white"
      : "bg-blue-600 text-white hover:bg-blue-700"
  }`}
>
  {isAdded ? "Added" : "Add to List"}
</button>
    </div>
  );
}
