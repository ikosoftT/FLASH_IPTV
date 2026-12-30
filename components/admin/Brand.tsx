import { BrandMark } from "@/components/ui/BrandMark";

export function AdminBrand() {
  return (
    <span className="admin-brand">
      <BrandMark className="admin-brand-mark" />
      <span className="admin-brand-name">
        FLASH<span className="admin-brand-suffix">4K</span>
        <span className="admin-brand-iptv">IPTV</span>
      </span>
    </span>
  );
}
