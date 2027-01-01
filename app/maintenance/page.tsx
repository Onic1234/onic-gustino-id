import type { Metadata } from "next";

import MaintenancePage from "@/modules/maintenance";
import { METADATA } from "@/common/constants/metadata";

export const metadata: Metadata = {
  title: `Sedang Dalam Perbaikan & Upgrade ${METADATA.exTitle}`,
  description:
    "Website sedang dalam tahap perbaikan dan upgrade untuk tampilan serta performa yang lebih baik. Kami akan segera kembali.",
  robots: {
    index: false,
    follow: false,
  },
};

const MaintenanceRoutePage = () => {
  return <MaintenancePage />;
};

export default MaintenanceRoutePage;
