import { AppProvider, useApp } from "./context/AppContext";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { BrowsePage } from "./pages/BrowsePage";
import { LoginPage } from "./pages/LoginPage";
import { ItemDetailPage } from "./pages/ItemDetailPage";
import { SwapRequestPage } from "./pages/SwapRequestPage";
import { ChatPage } from "./pages/ChatPage";
import { DashboardPage } from "./pages/DashboardPage";
import { AddItemPage } from "./pages/AddItemPage";
import { CalculatorPage } from "./pages/CalculatorPage";
import { AdminPage } from "./pages/AdminPage";
import { PrdDocumentPage } from "./pages/PrdDocumentPage";
const AppContent = () => {
  const { currentPage, isLoading } = useApp();
  return <div className="min-h-screen flex flex-col bg-stone-50 text-stone-900">
      <Navbar />

      <main className="flex-1">
        {isLoading ? <div className="max-w-7xl mx-auto px-4 py-20 text-center text-xs text-stone-500">
            Loading LoopWardrobe marketplace...
          </div> : <>
            {currentPage === "browse" && <BrowsePage />}
            {currentPage === "login" && <LoginPage />}
            {currentPage === "item-detail" && <ItemDetailPage />}
            {currentPage === "request-swap" && <SwapRequestPage />}
            {currentPage === "chat" && <ChatPage />}
            {currentPage === "dashboard" && <DashboardPage />}
            {(currentPage === "add-item" || currentPage === "edit-item") && <AddItemPage />}
            {currentPage === "calculator" && <CalculatorPage />}
            {currentPage === "admin" && <AdminPage />}
            {currentPage === "prd" && <PrdDocumentPage />}
          </>}
      </main>

      <Footer />
    </div>;
};
function App() {
  return <AppProvider>
      <AppContent />
    </AppProvider>;
}
export {
  App as default
};
