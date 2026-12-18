import {
  Calendar as SvarCalendar,
  Willow,
  type CalendarEvent,
} from "@svar-ui/react-calendar";
import "@svar-ui/react-calendar/all.css";
import styles from "./Calendar.module.css";

const date = new Date(2026, 4, 5);

// O tipo oficial valida os campos obrigatórios do evento: id, start e end.
const events: CalendarEvent[] = [
  {
    id: 1,
    start: new Date(2026, 4, 5, 9, 0),
    end: new Date(2026, 4, 5, 10, 0),
    text: "Andreia - Lipo",
  },
  {
    id: 2,
    start: new Date(2026, 4, 5, 11, 0),
    end: new Date(2026, 4, 5, 12, 0),
    text: "Gabriel",
  },
];

export default function Calendar() {
  return (
    <div className={styles.calendarContainer}>
      {/* Willow fornece o tema e as variáveis visuais exigidos pelo SVAR. */}
      <Willow>
        {/* O alias evita conflito com o nome deste componente React. */}
        <SvarCalendar events={events} date={date} />
      </Willow>
    </div>
  );
}
