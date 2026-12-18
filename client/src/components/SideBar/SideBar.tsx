import {
  Briefcase,
  Calendar,
  CircleUser,
  ClipboardList,
  Users,
  type LucideIcon,
} from "lucide-react";
import styles from "./SideBar.module.css";

export type TelaAtiva =
  | "calendario"
  | "agendamento"
  | "profissionais"
  | "servicos"
  | "clientes";

interface sideBarProps {
  telaAtiva?: TelaAtiva;
  aoAbrirCalendario?: () => void;
  aoAbrirAgendamento?: () => void;
  aoAbrirprofissional?: () => void;
  aoAbrirServico?: () => void;
  aoAbrirCliente?: () => void;
}

interface SideBarLink {
  icon: LucideIcon;
  label: string;
  onClick?: () => void;
}

export default function SideBar(props: sideBarProps = {}) {
  const links: SideBarLink[] = [
    {
      icon: Briefcase,
      label: "Calendário",
      onClick: props.aoAbrirCalendario,
    },
    {
      icon: Calendar,
      label: "Agendamento",
      onClick: props.aoAbrirAgendamento,
    },
    {
      icon: Users,
      label: "Profissionais",
      onClick: props.aoAbrirprofissional,
    },
    {
      icon: ClipboardList,
      label: "Serviços",
      onClick: props.aoAbrirServico,
    },
    {
      icon: CircleUser,
      label: "Clientes",
      onClick: props.aoAbrirCliente,
    },
  ];

  return (
    <nav className={styles.sideBar}>
      <div>
        <a href="" className={styles.sideBarLogo}>
          SysAgend
        </a>
      </div>
      <div className={styles.sideBarLinks}>
        {links.map(({ icon: Icon, label, onClick }) => (
          <button
            key={label}
            className={styles.sideBarLink}
            type="button"
            onClick={onClick}
          >
            <Icon aria-hidden="true" />
            {label}
          </button>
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
