"use client";

import { useEffect, useRef, useState } from "react";
import Image, { type StaticImageData } from "next/image";
import { X } from "lucide-react";

type ZoomImageProps = { image: StaticImageData; alt: string; sizes: string; className?: string };

/** Screenshot that opens in a large view when clicked. */
export function ZoomImage({ image, alt, sizes, className = "" }: ZoomImageProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const openedByPointer = useRef(false);
  const [open, setOpen] = useState(false);
  const wide = image.width > image.height;

  useEffect(() => {
    if (open) dialog.current?.showModal();
  }, [open]);

  function closed() {
    setOpen(false);
    // Closing returns focus to the screenshot. Only keyboard users need it there: focus also brings its card to the front.
    if (openedByPointer.current) trigger.current?.blur();
  }

  return (
    <>
      <button
        ref={trigger}
        type="button"
        onClick={(event) => {
          openedByPointer.current = event.detail > 0;
          setOpen(true);
        }}
        className="block w-full cursor-zoom-in focus-visible:-outline-offset-3"
      >
        <span className="sr-only">View larger: </span>
        <Image src={image} alt={alt} sizes={sizes} className={`block h-auto w-full ${className}`} />
      </button>
      {open && (
        <dialog
          ref={dialog}
          aria-label={alt}
          onClose={closed}
          onClick={(event) => event.target === event.currentTarget && event.currentTarget.close()}
          className="zoom-view m-0 h-dvh max-h-none w-screen max-w-none place-items-center overflow-hidden bg-transparent p-3 backdrop:bg-ink/75 open:grid open:grid-cols-[minmax(0,1fr)] lg:p-8"
        >
          <div className="relative flex max-h-full max-w-full flex-col border-[2.5px] bg-white">
            <div className="flex shrink-0 items-center justify-between gap-4 border-b-[2.5px] py-1.5 pr-1.5 pl-4">
              <p className="font-display text-sm font-medium">{wide ? <span className="lg:hidden">Swipe sideways to see it all</span> : null}</p>
              <button
                type="button"
                onClick={() => dialog.current?.close()}
                className="inline-flex cursor-pointer items-center gap-1.5 border-2 bg-highlight px-3 py-1.5 text-sm font-bold transition-colors hover:bg-primary"
              >
                Close
                <X aria-hidden size="1.15em" strokeWidth={2.5} />
              </button>
            </div>
            <div className="min-h-0 overflow-auto overscroll-contain">
              <Image
                src={image}
                alt={alt}
                sizes={wide ? "(min-width: 1024px) 95vw, 1200px" : "(min-width: 1024px) 35vw, 80vw"}
                className={`block ${wide ? "h-[62dvh] w-auto max-w-none lg:h-auto lg:max-h-[calc(100dvh-8rem)] lg:max-w-full" : "h-[calc(100dvh-7rem)] w-auto max-w-none"}`}
              />
            </div>
          </div>
        </dialog>
      )}
    </>
  );
}
