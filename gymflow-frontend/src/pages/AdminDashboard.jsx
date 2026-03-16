import { useState } from "react";
import Sidebar from "../components/Sidebar";
import AdminHome from "./admin/AdminHome";
import AssignTrainerPage from "./admin/AssignTrainerPage";
import ReportsPage from "./admin/ReportsPage";
import CreateFitnessClass from "./fitness/CreateFitnessClass";
import ViewFitnessClasses from "./fitness/ViewFitnessClasses";
export default function AdminDashboard() {
  const [page, setPage] = useState("admin-dashboard");

  const renderPage = () => {
    switch (page) {
      case "assign-trainer": return <AssignTrainerPage />;
      case "reports": return <ReportsPage />;
      case "fitness-create":
      return <CreateFitnessClass />;

      case "fitness-view":
      return <ViewFitnessClasses />;
      case "fitness-classes": return <ViewFitnessClasses />;
      default: 
      return <AdminHome onNavigate={setPage} />;
    }
  };

  return (
    <div style={{ display: "flex" }}>
      <Sidebar currentPage={page} onNavigate={setPage} />
      <main style={{ marginLeft: 240, flex: 1, padding: "36px 40px", minHeight: "100vh", background: "#f9fafb" }}>
        {renderPage()}
      </main>
    </div>
  );
}
