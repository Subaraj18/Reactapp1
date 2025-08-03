import React, { useContext, useMemo } from "react";
import { UserContext } from "./UserContext";

function Profile() {
  const { savedUsers } = useContext(UserContext);

  // Memoize the sorted list so it only recalculates when savedUsers changes
  const sortedUsers = useMemo(
    () => [...savedUsers].sort((a, b) => a.email.localeCompare(b.email)),
    [savedUsers]
  );

  return (
    <div style={{ maxWidth: 400, margin: "50px auto", padding: 20 }}>
      <h2>Profile</h2>
      <h4>All Registered Users (sorted):</h4>
      <ul>
        {sortedUsers.map((user, idx) => (
          <li key={idx}>{user.email}</li>
        ))}
      </ul>
    </div>
  );
}

export default Profile;