const logos = [
  { file: "SP1.jpeg", width: 768, height: 431, name: "High Court of Australia" },
  { file: "SP2.jpeg", width: 1200, height: 604, name: "Federal Court of Australia" },
  { file: "SP3.png", width: 848, height: 423, name: "Family Court of Australia (original logo)" },
  { file: "SP4.png", width: 500, height: 170, name: "Supreme Court of Victoria" },
  { file: "SP5.png", width: 1200, height: 584, name: "County Court of Victoria" },
  { file: "SP6.jpg", width: 672, height: 655, name: "Sheriff’s Office Victoria" },
  { file: "SP7.jpeg", width: 1285, height: 641, name: "Victoria Police" },
  { file: "SP8.jpeg", width: 1200, height: 383, name: "PEXA" },
  { file: "SP9.png", width: 504, height: 177, name: "LEAP" },
  { file: "SP10.png", width: 1514, height: 574, name: "NAATI Interpreter / Translator badge" },
];

export function PartnerLogoGrid() {
  return (
    <ul role="list" className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-5">
      {logos.map(({ file, width, height, name }) => (
        <li key={file} lang="en" className="flex aspect-[4/3] min-w-0 items-center justify-center bg-white p-3 sm:p-5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`/images/partners/${file}`}
            alt={name}
            width={width}
            height={height}
            loading="lazy"
            className="max-h-28 h-full w-full object-contain"
          />
        </li>
      ))}
    </ul>
  );
}
