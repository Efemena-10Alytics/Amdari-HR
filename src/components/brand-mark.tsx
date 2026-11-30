import Image from "next/image";

/** The Amdari wordmark used in the sidebar header. */
export function BrandMark() {
  return <Image src="/logo.svg" width={171} height={24} alt="AMDARI" priority />;
}
