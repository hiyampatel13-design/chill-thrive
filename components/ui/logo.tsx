import Link from "next/link";
import Image from "next/image";

export default function Logo() {
  return (
    <Link href="/" className="inline-flex items-center" aria-label="Chill Thrive Home">
      <Image
        src="/images/logo.jpeg"
        alt="Chill Thrive Ice Bath Center logo"
        width={40}
        height={40}
        className="rounded-lg object-contain bg-white"
      />
    </Link>
  );
}
