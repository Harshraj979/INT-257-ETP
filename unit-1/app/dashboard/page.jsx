//Create a nested routing structure for a dashboard. 
// Build /dashboard, /dashboard/profile, and /dashboard/settings pages. 
// Use a nested layout.js inside the dashboard folder that renders a sidebar with navigation links on the left and the active page content on the right.

export default function Dashboard() {
  return (
    <div>
      <h1 className="text-3xl font-bold text-blue-600 mb-4">
        Dashboard Home
      </h1>

      <p className="text-gray-700">
        Welcome to your dashboard!
      </p>
    </div>
  );
}