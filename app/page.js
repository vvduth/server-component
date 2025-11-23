import { Suspense } from "react";
import ServerActionsDemo from "./components/ServerActionsDemo";
import UsePromiseDemo from "./components/UsePromiseDemo";
import fs from "node:fs/promises";
import ErrorBoundary from "./components/ErrorBoundary";
export default async function Home() {
  const fetchUsersPromise = new Promise((resolve) =>
    setTimeout(async () => {
      const data = await fs.readFile("dummy-db.json", "utf-8");
      const users = JSON.parse(data);
      resolve(users);
    }, 2000)
  );
  return (
    <main>
      <ErrorBoundary
       fallback={<p>An error occurred while loading the users.</p>}
      >
        <Suspense fallback={<p>Loading Server Actions Demo...</p>}>
        <UsePromiseDemo userPromise={fetchUsersPromise} />
      </Suspense>
      </ErrorBoundary>
    </main>
  );
}
