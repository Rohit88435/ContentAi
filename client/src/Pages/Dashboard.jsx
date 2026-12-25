import React, { use } from "react";

function Dashboard({ user }) {
  return <div className="text-black text-4xl">{user.name}</div>;
}

export default Dashboard;
