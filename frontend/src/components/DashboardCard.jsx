import { useNavigate } from "react-router-dom";

function DashboardCard({
  icon,
  title,
  description,
  color,
  path,
}) {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(path)}
      className={`${color} rounded-2xl p-6 shadow-lg hover:scale-105 hover:shadow-2xl transition duration-300 cursor-pointer`}
    >
      <div className="text-5xl mb-4">{icon}</div>

      <h2 className="text-2xl font-bold">
        {title}
      </h2>

      <p className="mt-3 text-gray-600">
        {description}
      </p>
    </div>
  );
}

export default DashboardCard;