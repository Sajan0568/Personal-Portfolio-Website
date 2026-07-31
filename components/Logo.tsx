import Image from 'next/image';

export function Logo({ light = false }: { light?: boolean }) {
  return <span className={`inline-flex items-center rounded-xl ${light ? 'bg-white px-3 py-1.5' : ''}`}>
    <Image src="/ChatGPT_Image_Jul_31__2026__03_21_09_PM-removebg-preview.png" alt="SajanClicks — AI Marketing Expert and Consultant" width={190} height={78} priority className="h-auto w-[150px] object-contain sm:w-[175px]" />
  </span>;
}
