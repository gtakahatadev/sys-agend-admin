import {
  Briefcase,
  Calendar,
  CircleUser,
  ClipboardList,
  Home,
  Users,
  type LucideIcon,
} from "lucide-react";
import styles from "./SideBar.module.css";

type SidebarLink = {
  label: string;
  href: string;
  icon: LucideIcon;
};

const sidebarLinks: SidebarLink[] = [
  { label: "Inicio", href: "", icon: Home },
  { label: "Agenda geral", href: "", icon: Calendar },
  { label: "Profissionais", href: "", icon: Briefcase },
  { label: "Serviços", href: "", icon: ClipboardList },
  { label: "Clientes", href: "", icon: Users },
];

export default function SideBar() {
  return (
    <nav className={styles.sideBar}>
      <div>
        <a href="" className={styles.sideBarLogo}>
          SysAgend
        </a>
      </div>
      <div className={styles.sideBarLinks}>
        {sidebarLinks.map(({ label, href, icon: Icon }) => (
          <a key={label} href={href} className={styles.sideBarLink}>
            <Icon size={18} aria-hidden="true" />
            <span>{label}</span>
          </a>
          //fazer hover nos links dps
        ))}
      </div>
      <div className={styles.sideBarAccount}>
        <CircleUser
          className={styles.accountIcon}
          size={18}
          aria-hidden="true"
        />
        <button className={styles.accountButton}>Minha conta</button>
      </div>
    </nav>
  );
}
