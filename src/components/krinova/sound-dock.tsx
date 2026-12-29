import { Chat } from "./chat";
import { Listen } from "./listen";
import { SiteSound } from "./site-sound";

const button = "hard-shadow grid size-10 cursor-pointer place-items-center border-2 transition-colors hover:bg-extra sm:size-11 lg:size-[3.6rem]";

/** Reading aloud, the chat and the sound switch, always in reach in the corner of the screen. */
export function SoundDock() {
  return (
    <div role="group" aria-label="Listen, chat and sound" className="fixed right-3 bottom-3 z-30 flex flex-col gap-2 sm:right-4 sm:bottom-4 sm:gap-3 lg:right-6 lg:bottom-6 print:hidden">
      <Listen className={button} />
      <Chat className={button} />
      <SiteSound className={button} />
    </div>
  );
}
