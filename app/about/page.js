import Image from "next/image";
import Link from "next/link";
import DashboardShell from "../../components/dashboard-shell";

const audiences = [
  {
    title: "Workers",
    image: "/photos/doctor.jpg",
    copy: "Workers can plan medication schedules for patients, watch active reminders, and track doses that have been completed."
  },
  {
    title: "Students",
    image: "/photos/student (2).jpg",
    copy: "Busy students can use reminder schedules to stay consistent with treatment, vitamins, and supplements without missing classes."
  },
  {
    title: "Professionals",
    image: "/photos/Busy Professionals.jpg",
    copy: "Professionals benefit from structured alerts that fit into demanding calendars and reduce missed doses during long workdays."
  },
  {
    title: "Elder Patients",
    image: "/photos/elder patient.jpg",
    copy: "Elder patients get a simple way to follow medicine routines and can rely on caregivers to help track their schedule."
  },
  {
    title: "Fitness Enthusiasts",
    image: "/photos/gym.jpg",
    copy: "Health-focused users can manage supplements, hydration reminders, and recovery routines in the same workflow."
  }
];

export default function AboutPage() {
  return (
    <DashboardShell
      title="Health is a gift"
      subtitle="Overview"
      cta={
        <Link className="btn btn-primary" href="/reminders">
          Set Reminder
        </Link>
      }
    >
      <section className="hero-card">
        <div className="stack">
          <p className="pill">Medication adherence made simpler</p>
          <h2 style={{ fontSize: "clamp(2rem, 4vw, 3.2rem)" }}>One place for medicine schedules, alerts, and follow-through.</h2>
          <p className="subtle" style={{ lineHeight: 1.8 }}>
            This medicine reminder application helps users take their medications on time, supports caregivers and workers, and improves daily treatment consistency with realtime notifications.
          </p>
          <div className="split-actions">
            <Link className="btn btn-primary" href="/reminders/user">
              Personal reminders
            </Link>
            <Link className="btn btn-secondary" href="/reminders/worker">
              Worker mode
            </Link>
          </div>
        </div>
        <div className="hero-visual" />
      </section>

      <section className="grid-2" style={{ marginTop: 22 }}>
        <div className="section-card">
          <p className="subtle">Overview</p>
          <h3 style={{ marginBottom: 12 }}>Why it matters</h3>
          <p className="subtle" style={{ lineHeight: 1.8 }}>
            A reminder system reduces missed doses, supports chronic disease management, and gives patients and caregivers a clearer picture of what has already been taken.
          </p>
        </div>
        <div className="section-card">
          <p className="subtle">Main purpose</p>
          <h3 style={{ marginBottom: 12 }}>Designed for consistency</h3>
          <p className="subtle" style={{ lineHeight: 1.8 }}>
            The platform promotes adherence by combining secure login, structured reminder creation, completion tracking, and live reminder delivery through socket alerts.
          </p>
        </div>
      </section>

      <section className="stats-grid">
        <div className="stat-card">
          <strong>24/7</strong>
          <span className="subtle">Reminder access across the app with realtime delivery when a dose becomes due.</span>
        </div>
        <div className="stat-card">
          <strong>2 modes</strong>
          <span className="subtle">Separate flows for personal schedules and worker-managed patient reminders.</span>
        </div>
        <div className="stat-card">
          <strong>1 place</strong>
          <span className="subtle">Frontend, backend, auth, API routes, and sockets now live together in one Next.js app.</span>
        </div>
      </section>

      <section className="grid-2" style={{ marginTop: 22 }}>
        {audiences.map((item) => (
          <article className="section-card feature-card" key={item.title}>
            <Image alt={item.title} height={180} src={item.image} width={180} />
            <div>
              <h3 style={{ marginBottom: 10 }}>{item.title}</h3>
              <p className="subtle" style={{ lineHeight: 1.7 }}>
                {item.copy}
              </p>
            </div>
          </article>
        ))}
      </section>
    </DashboardShell>
  );
}
