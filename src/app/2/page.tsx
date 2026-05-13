import Theme2Layout from "./components/Theme2Layout";

export default function Theme2() {
  return (
    <Theme2Layout>
      <div className="min-h-screen w-full flex flex-col items-center justify-center bg-white text-black">
        <h1 className="text-4xl font-bold mb-4">Theme 2 Workspace</h1>
        <div className="text-center space-y-2 text-neutral-500">
          <p>Everything you build for Theme 2 goes in <code>src/app/2/</code>.</p>
          <p>This avoids merge conflicts with Theme 1 and Theme 3!</p>
        </div>
      </div>
    </Theme2Layout>
  );
}
