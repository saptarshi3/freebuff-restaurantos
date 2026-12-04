import { Routes, Route, Navigate } from "react-router-dom";
import OwnerLayout from "@/layouts/OwnerLayout";

import DemoGate from "@/pages/auth/DemoGate";
import Login from "@/pages/auth/Login";
import NotFound from "@/pages/auth/NotFound";

import OwnerDashboard from "@/pages/owner/Dashboard";
import Floor from "@/pages/owner/Floor";
import Orders from "@/pages/owner/Orders";
import Menu from "@/pages/owner/Menu";
import Team from "@/pages/owner/Team";
import Billing from "@/pages/owner/Billing";
import Reports from "@/pages/owner/Reports";
import Settings from "@/pages/owner/Settings";

import KitchenOrders from "@/pages/kitchen/KitchenOrders";

import WaiterHome from "@/pages/waiter/WaiterHome";
import WaiterTables from "@/pages/waiter/WaiterTables";
import WaiterTableService from "@/pages/waiter/WaiterTableService";
import WaiterRequests from "@/pages/waiter/WaiterRequests";
import WaiterOnboarding from "@/pages/waiter/WaiterOnboarding";
import WaiterProfile from "@/pages/waiter/WaiterProfile";

import GuestMenu from "@/pages/guest/GuestMenu";
import DishCustomize from "@/pages/guest/DishCustomize";
import GuestCart from "@/pages/guest/GuestCart";
import GuestOrders from "@/pages/guest/GuestOrders";
import GuestBill from "@/pages/guest/GuestBill";
import GuestBook from "@/pages/guest/GuestBook";

import GamesHubPage from "@/features/table-games/pages/GamesHubPage";
import GameFlowPage from "@/features/table-games/pages/GameFlowPage";
import JoinRoomPage from "@/features/table-games/pages/JoinRoomPage";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/demo" replace />} />
      <Route path="/login" element={<Login />} />
      <Route path="/demo" element={<DemoGate />} />

      {/* Owner (desktop) */}
      <Route path="/owner" element={<OwnerLayout />}>
        <Route index element={<Navigate to="/owner/dashboard" replace />} />
        <Route path="dashboard" element={<OwnerDashboard />} />
        <Route path="floor" element={<Floor />} />
        <Route path="orders" element={<Orders />} />
        <Route path="menu" element={<Menu />} />
        <Route path="team" element={<Team />} />
        <Route path="billing" element={<Billing />} />
        <Route path="reports" element={<Reports />} />
        <Route path="settings" element={<Settings />} />
      </Route>

      {/* Kitchen */}
      <Route path="/kitchen/orders" element={<KitchenOrders />} />
      <Route path="/kitchen" element={<Navigate to="/kitchen/orders" replace />} />

      {/* Waiter (mobile) */}
      <Route path="/waiter/home" element={<WaiterHome />} />
      <Route path="/waiter/tables" element={<WaiterTables />} />
      <Route path="/waiter/tables/:tableId" element={<WaiterTableService />} />
      <Route path="/waiter/requests" element={<WaiterRequests />} />
      <Route path="/waiter/onboarding" element={<WaiterOnboarding />} />
      <Route path="/waiter/profile" element={<WaiterProfile />} />
      <Route path="/waiter" element={<Navigate to="/waiter/home" replace />} />

      {/* Guest (mobile) */}
      <Route path="/guest/t/:tableCode" element={<GuestMenu />} />
      <Route path="/guest/t/:tableCode/item/:itemId" element={<DishCustomize />} />
      <Route path="/guest/t/:tableCode/cart" element={<GuestCart />} />
      <Route path="/guest/t/:tableCode/orders" element={<GuestOrders />} />
      <Route path="/guest/t/:tableCode/games" element={<GamesHubPage />} />
      <Route path="/guest/t/:tableCode/games/join" element={<JoinRoomPage />} />
      <Route path="/guest/t/:tableCode/games/:gameId" element={<GameFlowPage />} />
      <Route path="/guest/t/:tableCode/bill" element={<GuestBill />} />
      <Route path="/guest/book" element={<GuestBook />} />
      <Route path="/guest" element={<Navigate to="/guest/book" replace />} />

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
