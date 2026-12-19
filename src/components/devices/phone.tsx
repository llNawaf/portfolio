import Image, { type StaticImageData } from "next/image";

export function Phone({ image, alt, sizes, className = "" }: { image: StaticImageData; alt: string; sizes: string; className?: string }) {
  return (
    <div className={`relative aspect-[9/19.2] rounded-[2.1rem] bg-[var(--device)] p-[3.2%] ring-1 ring-black/50 shadow-lifted ${className}`}>
      <div className="relative size-full overflow-hidden rounded-[1.8rem] bg-[#f2f2f2] pt-[10%]">
        <div className="relative size-full">
          <Image src={image} alt={alt} fill sizes={sizes} placeholder="blur" className="object-cover object-top" />
        </div>
      </div>
      <span aria-hidden className="absolute start-1/2 top-[2.4%] h-[2.8%] w-[30%] -translate-x-1/2 rounded-full bg-[var(--device)] rtl:translate-x-1/2" />
    </div>
  );
}
