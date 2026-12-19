import Image, { type StaticImageData } from "next/image";

export function Laptop({ image, alt, sizes }: { image: StaticImageData; alt: string; sizes: string }) {
  return (
    <div className="relative mx-auto w-[84%]">
      <div className="relative rounded-t-[14px] rounded-b-[3px] bg-[var(--device)] p-[2.1%] pb-[2.8%] ring-1 ring-black/40">
        <span aria-hidden className="absolute start-1/2 top-[0.9%] size-[5px] -translate-x-1/2 rounded-full bg-white/15 rtl:translate-x-1/2" />
        <div className="relative aspect-[16/10] overflow-hidden rounded-[3px] bg-black">
          <Image
            src={image}
            alt={alt}
            fill
            sizes={sizes}
            placeholder="blur"
            className="object-cover object-top transition-[object-position] duration-[2400ms] ease-out-soft group-hover:object-bottom"
          />
          <span aria-hidden className="pointer-events-none absolute inset-0 bg-[linear-gradient(125deg,rgb(255_255_255/0.07),transparent_40%)]" />
        </div>
      </div>
      <div className="relative -mx-[7.5%] h-[9px] rounded-b-[14px] rounded-t-[2px] bg-[linear-gradient(var(--device-base-from),var(--device-base-to))] md:h-[12px]">
        <span aria-hidden className="absolute start-1/2 top-0 h-[45%] w-[13%] -translate-x-1/2 rounded-b-md bg-black/15 rtl:translate-x-1/2" />
      </div>
      <span aria-hidden className="absolute -bottom-5 inset-x-[6%] -z-10 h-8 rounded-[50%] bg-black/25 blur-xl dark:bg-black/60" />
    </div>
  );
}
