import { useShortlistStore } from "@/store/shortlistStore";

export function Shortlist() {
  const { selectedProfiles, removeProfile } = useShortlistStore();

  return (
    <div className="border rounded-lg p-4 bg-white shadow-md mb-6">
      <h2 className="text-lg font-semibold mb-3">
        Selected Profiles ({selectedProfiles.length})
      </h2>

      {selectedProfiles.length === 0 ? (
        <p className="text-gray-500">No profiles selected.</p>
      ) : (
        <div className="space-y-2">
          {selectedProfiles.map((profile) => (
            <div
              key={profile.username}
              className="flex justify-between items-center border rounded p-2"
            >
              <div>
                <p className="font-medium">{profile.fullname}</p>
                <p className="text-sm text-gray-500">
                  @{profile.username}
                </p>
              </div>

              <button
                onClick={() => removeProfile(profile.username)}
                className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}