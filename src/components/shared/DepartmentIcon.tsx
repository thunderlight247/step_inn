import type { SvgIconProps } from "@mui/material/SvgIcon";
import AppsRounded from "@mui/icons-material/AppsRounded";
import ShoppingBasketOutlined from "@mui/icons-material/ShoppingBasketOutlined";
import ChildFriendlyOutlined from "@mui/icons-material/ChildFriendlyOutlined";
import SpaOutlined from "@mui/icons-material/SpaOutlined";
import CheckroomOutlined from "@mui/icons-material/CheckroomOutlined";
import PhoneIphoneOutlined from "@mui/icons-material/PhoneIphoneOutlined";
import HomeOutlined from "@mui/icons-material/HomeOutlined";
import LocalOfferOutlined from "@mui/icons-material/LocalOfferOutlined";
import type { ActiveDepartment } from "@/context/AppContext";

const icons: Record<ActiveDepartment, typeof AppsRounded> = {
  all: AppsRounded,
  produce: ShoppingBasketOutlined,
  baby: ChildFriendlyOutlined,
  cosmetics: SpaOutlined,
  fashion: CheckroomOutlined,
  electronics: PhoneIphoneOutlined,
  household: HomeOutlined,
  clearance: LocalOfferOutlined,
};

export default function DepartmentIcon({
  id,
  ...props
}: { id: ActiveDepartment } & SvgIconProps) {
  const Icon = icons[id];
  return <Icon {...props} />;
}
