import {
  ArrowLeft,
  Clock3,
  Github,
  Headphones,
  ListMusic,
  Music2,
  RotateCcw,
  Timer,
} from "lucide-react";
import { Link } from "react-router-dom";
import { ThemeToggle } from "../components/ThemeToggle";

const features = [
  {
    icon: Music2,
    title: "A library from your device",
    description:
      "Import audio files stored locally on your phone and listen without an account, streaming, or a network connection.",
  },
  {
    icon: ListMusic,
    title: "Queue and playlists",
    description:
      "Build a listening queue, organize tracks into playlists, and keep a track in more than one playlist.",
  },
  {
    icon: Clock3,
    title: "Pick up where you left off",
    description:
      "Podcasts and audiobooks resume from their saved position, while music starts from the beginning when selected.",
  },
  {
    icon: Headphones,
    title: "Playback that stays with you",
    description:
      "Use notification and lock-screen controls while listening, with playback handled by the native audio service.",
  },
  {
    icon: RotateCcw,
    title: "Playback your way",
    description:
      "Adjust playback speed, repeat a playlist, and set an optional start time for a track.",
  },
  {
    icon: Timer,
    title: "Wind-down timer",
    description:
      "Set a sleep timer to stop playback when you are ready to call it a night.",
  },
];

const techStack = [
  "React Native 0.88",
  "TypeScript",
  "React Native Track Player",
  "Zustand",
  "MMKV",
  "React Navigation",
  "Reanimated",
];

const technicalHighlights = [
  "Built as an Android app with React Native and TypeScript.",
  "Keeps playback in the native audio service instead of tying it to a screen's lifecycle.",
  "Uses Zustand for app state and MMKV for local persistence, including the queue and playback progress.",
  "Centralizes playback and queue decisions in a controller; the native player loads one track at a time.",
  "Works with audio files on the device; there is no account, streaming, or network dependency.",
];

const screenshots = [
  {
    title: "Home",
    image: "/Fadhillah-Portfolio/images/otowave/homepage.png",
    description: "Continue listening to recently played audio.",
  },
  {
    title: "Library",
    image: "/Fadhillah-Portfolio/images/otowave/librarypage.png",
    description: "Browse and import audio stored on your device.",
  },
  {
    title: "Queue and Playlists",
    image: "/Fadhillah-Portfolio/images/otowave/playlistpage.png",
    description: "Create playlists and choose what to listen to next.",
  },
  {
    title: "Playlist",
    image: "/Fadhillah-Portfolio/images/otowave/example_playlist.png",
    description: "Browse and play tracks in a playlist.",
  },
];

export const OTOwaveProject = () => {
  return (
    <div className="min-h-screen bg-background px-4 py-12 text-foreground">
      <ThemeToggle />
      <div className="container mx-auto max-w-4xl space-y-12 text-left">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-primary transition-opacity hover:opacity-80"
        >
          <ArrowLeft size={18} />
          Back to Portfolio
        </Link>

        <section className="space-y-5">
          <div className="flex flex-wrap items-center gap-3">
            <p className="text-sm font-semibold uppercase tracking-wide text-primary">
              Personal Project
            </p>
            <span className="rounded-full border border-primary/40 bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
              In Development
            </span>
          </div>
          <h1 className="text-4xl font-bold leading-tight md:text-5xl">
            OTOwave
          </h1>
          <p className="text-xl text-muted-foreground">
            An audio player for the music and audio files that are
            already on your Android device.
          </p>
          <p className="text-primary">
            React Native, TypeScript, Android Audio, Zustand, MMKV
          </p>

          <div className="flex flex-wrap gap-4 pt-2">
            <a
              href="https://github.com/AditFadhillah/OTOwave"
              target="_blank"
              rel="noopener noreferrer"
              className="cosmic-button inline-flex items-center gap-2"
            >
              <Github size={18} />
              Source Code
            </a>
          </div>
        </section>

        <img
          src="/Fadhillah-Portfolio/images/otowave/playerpage.png"
          alt="OTOwave now playing screen"
          className="mx-auto w-full max-w-[280px] rounded-xl border border-border"
        />

        <section className="space-y-6">
          <h2 className="text-2xl font-bold">App Screenshots</h2>
          <div className="grid gap-6 md:grid-cols-2">
            {screenshots.map(({ title, image, description }) => (
              <article
                key={title}
                className="space-y-3 rounded-xl border border-border bg-card p-4"
              >
                <img
                  src={image}
                  alt={`OTOwave ${title} screen`}
                  className="mx-auto w-full max-w-[280px] rounded-xl border border-border"
                />
                <h3 className="text-lg font-semibold">{title}</h3>
                <p className="text-sm text-muted-foreground">{description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold">Overview</h2>
          <p className="leading-relaxed text-muted-foreground">
            OTOwave brings local audio, playlists, and playback controls
            together in one focused Android app. It is designed for listening
            to files on your device, resuming podcasts and audiobooks, and
            continuing playback from notification or lock-screen controls.
            There is no account, streaming, or network access.
          </p>
        </section>

        <section className="space-y-6">
          <h2 className="text-2xl font-bold">Listening Features</h2>
          <div className="grid gap-6 md:grid-cols-2">
            {features.map((feature) => (
              <article
                key={feature.title}
                className="space-y-3 rounded-xl border border-border bg-card p-5"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-primary/20 bg-primary/10 text-primary">
                  <feature.icon size={20} aria-hidden="true" />
                </div>
                <h3 className="text-lg font-semibold">{feature.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {feature.description}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold">Technical Highlights</h2>
          <ul className="list-disc space-y-2 pl-5 text-muted-foreground">
            {technicalHighlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold">Tech Stack</h2>
          <div className="flex flex-wrap gap-2">
            {techStack.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-border bg-card px-3 py-1 text-sm text-muted-foreground"
              >
                {tech}
              </span>
            ))}
          </div>
        </section>

        <section className="space-y-4 rounded-xl border border-primary/30 bg-primary/5 p-6">
          <h2 className="text-2xl font-bold">Project Status</h2>
          <p className="leading-relaxed text-muted-foreground">
            The Android app includes local audio import, queue and playlist
            management, recent listening history, saved positions for podcasts
            and audiobooks, custom start times, a sleep timer, and notification
            controls. OTOwave is still in development, with more refinement and
            testing ahead.
          </p>
        </section>
      </div>
    </div>
  );
};
