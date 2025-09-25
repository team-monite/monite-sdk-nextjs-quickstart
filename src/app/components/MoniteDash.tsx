// app/components/MoniteDashboard.tsx
'use client'; // Next.js directive to run this component on the client side

import { useState } from "react"; // React hook for managing component state
import styles from "../page.module.css"; // Import CSS module for scoped styling
import MoniteComp, { type MoniteView } from "./MoniteComp"; // Monite component and its view type

// Navigation configuration: defines available Monite views and their labels
const NAV: { id: MoniteView; label: string }[] = [
  // You can extend this list with additional views in the future:
  // { id: "invoices", label: "Invoices" },
  { id: "payables", label: "Payables" },
  { id: "counterparts", label: "Counterparts" },
  { id: "receivables", label: "Receivables" },
  { id: "products", label: "Products & services" },
  { id: "approval_policies", label: "Approval Policies" },
  { id: "approval_requests", label: "Approval Requests" },
  { id: "user_roles", label: "User Roles" },
  { id: "tags", label: "Tags" },
  { id: "onboarding", label: "Onboarding" }
];

// Main dashboard component
export default function MoniteDashboard() {
  // State to track which Monite view is currently selected
  const [selected, setSelected] = useState<MoniteView>("payables");

  return (
    <>
      {/* Sidebar navigation */}
      <aside className={styles.sidebar}>
        {/* Sidebar header */}
        <div className={styles.sidebarHeader}>Monite React SDK Components</div>

        {/* Navigation buttons for each available view */}
        <nav className={styles.nav}>
          {NAV.map((item) => (
            <button
              key={item.id} // Unique key for React's rendering
              type="button"
              onClick={() => setSelected(item.id)} // Change selected view on click
              className={
                selected === item.id
                  ? `${styles.navItem} ${styles.navItemActive}` // Highlight active item
                  : styles.navItem
              }
            >
              {item.label} {/* Display label from NAV config */}
            </button>
          ))}
        </nav>
      </aside>

      {/* Main content area showing the selected Monite component */}
      <main className={styles.main}>
        <MoniteComp view={selected} /> {/* Render MoniteComp for the selected view */}
      </main>
    </>
  );
}
