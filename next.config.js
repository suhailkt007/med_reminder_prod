/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      { source: "/login.html", destination: "/auth", permanent: true },
      { source: "/main.html", destination: "/about", permanent: true },
      { source: "/firstPage.html", destination: "/", permanent: true },
      { source: "/reminder.html", destination: "/reminders", permanent: true },
      { source: "/worker.html", destination: "/reminders/user", permanent: true },
      { source: "/nurse.html", destination: "/reminders/worker", permanent: true },
      { source: "/support.html", destination: "/support", permanent: true },
      { source: "/feedback.html", destination: "/feedback", permanent: true }
    ];
  }
};

module.exports = nextConfig;
