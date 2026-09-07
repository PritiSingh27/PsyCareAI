import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { AppContext } from "../context/AppContext";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import {
  FileText,
  FileDown,
  CalendarDays,
  TrendingUp,
  ClipboardCheck,
  ChevronRight,
  Info
} from "lucide-react";

function Reports() {
  const { assessments, currentUser } = useContext(AppContext);

  const userAssessments = assessments ? [...assessments].reverse() : [];

  const handleDownloadSingle = (item) => {
    alert(
      `Evaluation Report (${item.date})\nPercentage: ${item.percentageScore || Math.round((item.score / 30) * 100)}%\nStatus: ${item.riskLevel}\nReport summary downloaded.`
    );
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#090D16] text-slate-900 dark:text-slate-100 theme-transition">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

          {/* Sidebar */}
          <div className="lg:col-span-3">
            <Sidebar />
          </div>

          {/* Main Content Area */}
          <div className="lg:col-span-9 space-y-6">

            {/* Header Banner */}
            <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <FileText className="text-indigo-600 dark:text-indigo-400" size={20} />
                  <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
                    Progress & Evaluation History
                  </h1>
                </div>
                <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                  Historical log of completed screening evaluations, score trends, and category reports.
                </p>
              </div>

              <Link
                to="/assessment"
                className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-semibold transition-colors flex items-center gap-1.5"
              >
                <ClipboardCheck size={15} />
                <span>Take New Evaluation</span>
              </Link>
            </div>

            {/* Evaluation Log Table */}
            <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs p-6 space-y-4">
              <div className="flex justify-between items-center">
                <h2 className="text-base font-semibold text-slate-900 dark:text-white">
                  Completed Evaluations Log ({userAssessments.length})
                </h2>
              </div>

              {userAssessments.length > 0 ? (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 uppercase font-bold tracking-wider">
                      <tr>
                        <th className="p-3">Evaluation Date</th>
                        <th className="p-3">Score & Percentage</th>
                        <th className="p-3">Primary Domain Concern</th>
                        <th className="p-3">Severity Band</th>
                        <th className="p-3 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                      {userAssessments.map((item, index) => {
                        const pct = item.percentageScore || Math.round((item.score / 30) * 100);
                        return (
                          <tr key={item.id || index} className="hover:bg-slate-50/60 dark:hover:bg-slate-800/30">
                            <td className="p-3 font-semibold text-slate-900 dark:text-white">
                              {item.date}
                            </td>
                            <td className="p-3 text-slate-700 dark:text-slate-200 font-bold">
                              {pct}%
                            </td>
                            <td className="p-3 text-slate-600 dark:text-slate-300">
                              {item.highestCategory || "Stress & Wellbeing"}
                            </td>
                            <td className="p-3">
                              <span className={`px-2.5 py-0.5 rounded text-[11px] font-bold border ${
                                item.statusBadgeColor || "bg-indigo-50 text-indigo-700 border-indigo-200"
                              }`}>
                                {item.riskLevel}
                              </span>
                            </td>
                            <td className="p-3 text-right">
                              <button
                                onClick={() => handleDownloadSingle(item)}
                                className="inline-flex items-center gap-1 px-3 py-1.5 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 rounded font-semibold transition-colors cursor-pointer"
                              >
                                <FileDown size={13} />
                                <span>Report</span>
                              </button>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="py-12 text-center text-xs text-slate-500 space-y-2">
                  <Info size={24} className="mx-auto text-slate-400" />
                  <p className="font-semibold text-slate-700 dark:text-slate-300">No Assessment History Found</p>
                  <p>Complete your first screening test to start tracking progress.</p>
                </div>
              )}
            </div>

          </div>

        </div>
      </div>
    </div>
  );
}

export default Reports;
