import { FileText, Clock, TrendingUp } from "lucide-react";

const StatsCard = ({ title, value, description, icon: Icon, iconColor }) => {
const iconColors = {
indigo: "bg-indigo-100 text-indigo-600",
emerald: "bg-emerald-100 text-emerald-600",
amber: "bg-amber-100 text-amber-600",
};

return ( <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"> <div className="flex items-start justify-between"> <div> <p className="text-sm font-medium text-gray-500">{title}</p>


      <h2 className="mt-3 text-3xl font-bold text-gray-900">
        {value}
      </h2>
    </div>

    <div
      className={`flex h-12 w-12 items-center justify-center rounded-xl ${
        iconColors[iconColor] || iconColors.indigo
      }`}
    >
      <Icon size={23} />
    </div>
  </div>

  <div className="mt-5 flex items-center gap-2 text-sm text-gray-500">
    <TrendingUp size={16} className="text-emerald-600" />
    <span>{description}</span>
  </div>
</div>
);
};

export default StatsCard;
