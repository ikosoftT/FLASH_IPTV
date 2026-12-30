import Image from "next/image";

export function WhatsAppMark({ size = 16 }: { size?: number }) {
  return (
    <Image
      src="/imgs/whatsapp-logo.svg"
      alt=""
      width={size}
      height={size}
      unoptimized
      aria-hidden="true"
    />
  );
}
