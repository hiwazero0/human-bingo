import { BingoBoard } from "@/components/BingoBoard";
import { InAppBrowserNotice } from "@/components/InAppBrowserNotice";

export default function HomePage() {
  return (
    <main className="mx-auto w-full max-w-2xl px-3 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-[calc(3.5rem+env(safe-area-inset-top))] sm:px-6 sm:pt-24">
      <InAppBrowserNotice />
      <BingoBoard />
    </main>
  );
}
