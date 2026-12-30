import Image from "next/image";

export default function SiteMockup() {
  return (
    <div className="svc-visual svc-hero-photo">
      <Image
        width={1600}
        height={1000}
        sizes="(max-width: 720px) 100vw, (max-width: 1380px) 45vw, 578px"
        loading="eager"
        src="/projects/vitrine-thumbnail.webp"
        alt=""
        draggable={false}
      />
    </div>
  );
}
