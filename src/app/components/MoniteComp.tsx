'use client'; // Next.js directive indicating this component should run on the client side

import React from "react";
import {
  MoniteProvider,      // Provider that sets up Monite SDK context
  Payables,            // Component for displaying/managing payables
  Receivables,         // Component for displaying/managing receivables
  ApprovalPolicies,    // Component for managing approval policies
  ApprovalRequests,    // Component for managing approval requests
  Counterparts,        // Component for managing business counterparts
  Products,            // Component for managing products
  Tags,                // Component for managing tags
  UserRoles,           // Component for managing user roles
  Onboarding           // Component for onboarding flows
} from "@monite/sdk-react";

// Define a TypeScript union type for all supported Monite view options
export type MoniteView = 
  "payables" |
  "counterparts" |
  "receivables" |
  "approval_policies" |
  "approval_requests" |
  "products" |
  "tags" |
  "user_roles" |
  "onboarding";

// Main Monite component
export default function MoniteComp({ view }: { view: MoniteView }) {

  console.log(view); // Debug log: shows which view was requested
  
  // Monite API credentials/config (replace with dynamic values in production)
  const entityId = "15238f3f-b306-4b28-996c-6dcbfa784bbd";
  const apiBaseUrl = "https://api.sandbox.monite.com/v1";
  console.log(entityId); // Debug log: shows entity ID being used

  // Async function to retrieve an access token from our backend API route
  const fetchToken = async () => {
    const res = await fetch("/api/monite-token", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      cache: "no-store", // Always fetch a fresh token
    });
    if (!res.ok) throw new Error("Failed to fetch Monite token");
    return res.json(); // Return token JSON payload
  };

  // Monite configuration object to pass to the provider
  const monite = {
    apiUrl: apiBaseUrl,
    entityId,
    fetchToken,
  };

  // Default widget is Payables; overridden based on the `view` prop
  let Widget: React.ReactNode = <Payables />;
  if (view === "counterparts") Widget = <Counterparts />;
  if (view === "receivables") Widget = <Receivables />;
  if (view === "products") Widget = <Products />;
  if (view === "approval_policies") Widget = <ApprovalPolicies />;
  if (view === "approval_requests") Widget = <ApprovalRequests />;
  if (view === "tags") Widget = <Tags />;
  if (view === "user_roles") Widget = <UserRoles />;
  if (view === "onboarding") Widget = <Onboarding />;

  // Render Monite widget inside MoniteProvider for proper context
  return (
    <div className="monite-scope">
      <MoniteProvider monite={monite} locale={{ code: "en-US" }} theme={{}}>
        {Widget}
      </MoniteProvider>
    </div>
  );
}
