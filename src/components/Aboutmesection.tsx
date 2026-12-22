import { useRef, useState } from "react";
import { certificates, internships, type Document } from "../data";

function DocumentList({
  heading,
  items,
  onOpen,
}: {
  heading: string;
  items: Document[];
  onOpen: (doc: Document) => void;
}) {
  return (
    <section>
      <h3 className="text-base font-semibold text-ash">{heading}</h3>
      <ul className="mt-3">
        {items.map((doc) => (
          <li key={doc.title} className="border-t border-line first:border-t-0">
            <button
              type="button"
              onClick={() => onOpen(doc)}
              className="group flex w-full cursor-pointer items-center gap-4 py-3 text-left"
            >
              <img
                src={doc.image}
                alt=""
                loading="lazy"
                className="h-12 w-16 shrink-0 rounded-sm border border-line bg-white object-cover object-top"
              />
              <span className="flex-1 text-lg font-medium leading-snug group-hover:text-flag">
                {doc.title}
              </span>
              <span className="text-sm text-ash">View</span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Aboutmesection() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [selected, setSelected] = useState<Document | null>(null);

  const open = (doc: Document) => {
    setSelected(doc);
    dialogRef.current?.showModal();
  };

  return (
    <section id="about" className="frame py-20 md:py-28">
      <h2 className="section-title">About</h2>

      <div className="mt-12 grid gap-14 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-20">
        <div className="max-w-[34rem] space-y-6 font-text text-[1.3rem] leading-[1.7]">
          <p>
            I’m a full-stack developer focused on building modern, interactive, performance-driven
            apps.
          </p>
          <p>
            From real-time chat platforms to finance trackers and news apps, I like making products
            that pair clean design with practical features.
          </p>
          <p>
            I’ve built internal software and RESTful APIs during internships at ADNOC and the
            Ministry of Human Resources and Emiratisation in the UAE.
          </p>
          <p>
            Away from the keyboard, I follow Formula 1, fast-moving innovation and futuristic
            interface design.
          </p>
        </div>

        <div className="space-y-10">
          <DocumentList heading="Internships" items={internships} onOpen={open} />
          <DocumentList heading="Certificates" items={certificates} onOpen={open} />
        </div>
      </div>

      <dialog
        ref={dialogRef}
        aria-label={selected?.title ?? "Document"}
        onClick={(event) => {
          if (event.target === dialogRef.current) dialogRef.current?.close();
        }}
        className="m-auto max-h-[92dvh] max-w-[min(92vw,64rem)] rounded-md bg-paper p-3 backdrop:bg-tarmac/70"
      >
        {selected && (
          <>
            <img
              src={selected.image}
              alt={selected.title}
              className="block max-h-[78dvh] w-auto max-w-full object-contain"
            />
            <p className="mt-3 flex items-center justify-between gap-4">
              <span className="font-medium">{selected.title}</span>
              <button
                type="button"
                onClick={() => dialogRef.current?.close()}
                className="button button-outline cursor-pointer !px-4 !py-2"
              >
                Close
              </button>
            </p>
          </>
        )}
      </dialog>
    </section>
  );
}

export default Aboutmesection;
