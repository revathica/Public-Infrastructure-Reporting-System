
import { Link } from "react-router-dom";
import { Home } from "lucide-react";

function AdminHomeButton() {
  return (
    <Link
      to="/admin-dashboard"
      className="inline-flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg shadow hover:bg-blue-700 transition"
    >
      <Home size={20} />
      <span>Admin Home</span>
    </Link>
  );
}

export default AdminHomeButton;
