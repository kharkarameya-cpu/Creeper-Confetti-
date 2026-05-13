import { redirect } from "next/navigation";

export default function Home() {
  // Redirect the root page to the main Theme 3 developed earlier
  redirect("/3");
}
