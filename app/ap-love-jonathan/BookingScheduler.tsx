"use client";

import { useMemo, useState } from "react";
import {
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock3,
  Mail,
  UserRound,
} from "lucide-react";
import styles from "./page.module.css";

const timeSlots = ["9:00 AM", "11:30 AM", "2:00 PM", "4:30 PM"];

type BookingState = {
  name: string;
  email: string;
  phone: string;
  organization: string;
  eventType: string;
  audience: string;
  notes: string;
};

const initialBooking: BookingState = {
  name: "",
  email: "",
  phone: "",
  organization: "",
  eventType: "Keynote",
  audience: "",
  notes: "",
};

function getDateKey(date: Date) {
  return `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`;
}

function isAvailableDate(date: Date) {
  const day = date.getDay();
  const dateOfMonth = date.getDate();
  return date >= new Date(new Date().setHours(0, 0, 0, 0)) && day !== 0 && day !== 1 && dateOfMonth % 7 !== 0;
}

export default function BookingScheduler() {
  const [month, setMonth] = useState(() => new Date(new Date().getFullYear(), new Date().getMonth(), 1));
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState("");
  const [booking, setBooking] = useState<BookingState>(initialBooking);
  const [submitted, setSubmitted] = useState(false);

  const calendarDays = useMemo(() => {
    const firstDay = new Date(month.getFullYear(), month.getMonth(), 1);
    const firstVisible = new Date(firstDay);
    firstVisible.setDate(firstVisible.getDate() - firstVisible.getDay());
    return Array.from({ length: 42 }, (_, index) => {
      const date = new Date(firstVisible);
      date.setDate(firstVisible.getDate() + index);
      return date;
    });
  }, [month]);

  const monthLabel = month.toLocaleDateString("en-US", { month: "long", year: "numeric" });
  const selectedDateLabel = selectedDate?.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });

  function changeMonth(offset: number) {
    setMonth((current) => new Date(current.getFullYear(), current.getMonth() + offset, 1));
    setSelectedDate(null);
    setSelectedTime("");
  }

  function updateBooking(field: keyof BookingState, value: string) {
    setBooking((current) => ({ ...current, [field]: value }));
  }

  function submitRequest(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <section className={styles.scheduler} id="booking">
        <div className={styles.confirmation}>
          <span className={styles.confirmationIcon}><CheckCircle2 size={35} /></span>
          <p className={styles.confirmationKicker}>REQUEST CAPTURED</p>
          <h2>Let&apos;s make the next step easy.</h2>
          <p>
            This prototype has captured your request for <strong>{selectedDateLabel}</strong> at{" "}
            <strong>{selectedTime}</strong>. In the live website, Jonathan&apos;s team would
            receive these details and send availability confirmation, contract, and payment
            options.
          </p>
          <div className={styles.confirmationSummary}>
            <span><UserRound size={16} /> {booking.name}</span>
            <span><Mail size={16} /> {booking.email}</span>
            <span><CalendarDays size={16} /> {booking.eventType}</span>
          </div>
          <button type="button" className={styles.buttonPrimary} onClick={() => setSubmitted(false)}>
            Make another request <ArrowRight size={16} />
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className={styles.scheduler} id="booking">
      <div className={styles.schedulerIntro}>
        <div className={styles.sectionLabel}><span>05</span> REQUEST A BOOKING</div>
        <h2>Find a day.<br /><em>Make an impact.</em></h2>
        <p>
          Choose an available date and time, then tell us a little about your event.
          A live version would send this directly to Jonathan&apos;s scheduling team.
        </p>
        <div className={styles.availabilityLegend}>
          <span><i className={styles.availableDot} /> Available</span>
          <span><i className={styles.unavailableDot} /> Unavailable</span>
        </div>
      </div>

      <div className={styles.bookingPanel}>
        <div className={styles.calendarColumn}>
          <div className={styles.calendarHeader}>
            <button type="button" onClick={() => changeMonth(-1)} aria-label="Previous month">
              <ChevronLeft size={18} />
            </button>
            <h3>{monthLabel}</h3>
            <button type="button" onClick={() => changeMonth(1)} aria-label="Next month">
              <ChevronRight size={18} />
            </button>
          </div>
          <div className={styles.calendarWeekdays}>
            {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => <span key={day}>{day}</span>)}
          </div>
          <div className={styles.calendarGrid}>
            {calendarDays.map((date) => {
              const inMonth = date.getMonth() === month.getMonth();
              const available = inMonth && isAvailableDate(date);
              const selected = selectedDate && getDateKey(date) === getDateKey(selectedDate);
              return (
                <button
                  type="button"
                  key={getDateKey(date)}
                  disabled={!available}
                  onClick={() => {
                    setSelectedDate(date);
                    setSelectedTime("");
                  }}
                  className={`${!inMonth ? styles.outsideMonth : ""} ${available ? styles.availableDay : ""} ${selected ? styles.selectedDay : ""}`}
                  aria-label={`${date.toLocaleDateString("en-US", { month: "long", day: "numeric" })}${available ? ", available" : ", unavailable"}`}
                >
                  {date.getDate()}
                </button>
              );
            })}
          </div>
          {selectedDate && (
            <div className={styles.timePicker}>
              <div className={styles.timePickerLabel}>
                <Clock3 size={15} />
                <span>Available times for {selectedDate.toLocaleDateString("en-US", { month: "short", day: "numeric" })}</span>
              </div>
              <div className={styles.timeSlots}>
                {timeSlots.map((time) => (
                  <button
                    type="button"
                    key={time}
                    onClick={() => setSelectedTime(time)}
                    className={selectedTime === time ? styles.selectedTime : ""}
                  >
                    {time}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        <form className={styles.requestForm} onSubmit={submitRequest}>
          <div className={styles.formHeading}>
            <span>YOUR EVENT DETAILS</span>
            <strong>{selectedDateLabel ? `${selectedDateLabel} · ${selectedTime || "Choose a time"}` : "Select a date to begin"}</strong>
          </div>

          <label>
            Full name
            <input required value={booking.name} onChange={(event) => updateBooking("name", event.target.value)} placeholder="Your name" />
          </label>
          <div className={styles.formRow}>
            <label>
              Email
              <input required type="email" value={booking.email} onChange={(event) => updateBooking("email", event.target.value)} placeholder="you@example.com" />
            </label>
            <label>
              Phone
              <input type="tel" value={booking.phone} onChange={(event) => updateBooking("phone", event.target.value)} placeholder="(555) 555-5555" />
            </label>
          </div>
          <label>
            School / organization
            <input required value={booking.organization} onChange={(event) => updateBooking("organization", event.target.value)} placeholder="Organization name" />
          </label>
          <div className={styles.formRow}>
            <label>
              Event type
              <select value={booking.eventType} onChange={(event) => updateBooking("eventType", event.target.value)}>
                <option>Keynote</option>
                <option>School assembly</option>
                <option>Leadership workshop</option>
                <option>Community seminar</option>
                <option>Coaching session</option>
              </select>
            </label>
            <label>
              Expected audience
              <input required value={booking.audience} onChange={(event) => updateBooking("audience", event.target.value)} placeholder="e.g. 300 students" />
            </label>
          </div>
          <label>
            Tell us about the event
            <textarea value={booking.notes} onChange={(event) => updateBooking("notes", event.target.value)} placeholder="Goals, location, audience, and anything Jonathan should know" rows={3} />
          </label>
          <button type="submit" className={styles.requestButton} disabled={!selectedDate || !selectedTime}>
            Send booking request <ArrowRight size={16} />
          </button>
          <p className={styles.formHelp}>
            No payment is collected here. This prototype records a request only.
          </p>
        </form>
      </div>
    </section>
  );
}
