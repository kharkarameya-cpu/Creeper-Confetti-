import Theme1Layout from "./components/Theme1Layout";

export default function Theme1() {
  return (
    <Theme1Layout>
      <div className="min-h-screen w-full flex flex-col items-center justify-center bg-white text-black">
        <h1 className="text-4xl font-bold mb-4">Theme 1 Workspace</h1>
        <div className="text-center space-y-2 text-neutral-500">
          <p>Everything you build for Theme 1 goes in <code>src/app/1/</code>.</p>
          <p>This avoids merge conflicts with Theme 2 and Theme 3!</p>
        </div>
      </div>
    </Theme1Layout>
  );
}
