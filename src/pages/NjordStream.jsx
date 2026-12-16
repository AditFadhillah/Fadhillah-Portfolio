import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import { ProjectImage } from "../components/ProjectImage";
import { ThemeToggle } from "../components/ThemeToggle";

const replayClockExample = `if (speed == 0.0 || previousEventTime == null) {
    return;
}
long eventGapMillis = Duration.between(previousEventTime, eventTime).toMillis();
long replayGapMillis = Math.round(eventGapMillis / speed);
if (replayGapMillis > 0) {
    Thread.sleep(replayGapMillis);
}`;

const flinkExample = `environment.fromSource(
        source,
        WatermarkStrategy
                .<String>forBoundedOutOfOrderness(Duration.ofSeconds(15))
                .withTimestampAssigner((value, timestamp) -> parseEvent(value).timestamp().toEpochMilli()),
        "AIS Kafka source")
    .map(AisStreamProcessor::parseEvent)
    .addSink(new ElasticsearchPositionSink(elasticsearchUrl));`;

const documentIdExample = `String index = "ais-positions-" + INDEX_DATE.format(event.timestamp());
String documentId = event.mmsi() + "-" + event.timestamp().toEpochMilli();`;

export const NjordStreamProject = () => {
  return (
    <div className="min-h-screen bg-background text-foreground px-4 py-12">
      <ThemeToggle />
      <div className="container max-w-4xl mx-auto space-y-12 text-left">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-primary hover:opacity-80 transition-opacity"
        >
          <ArrowLeft size={18} />
          Back to Portfolio
        </Link>

        <section className="space-y-4">
          <p className="text-sm uppercase tracking-wide text-primary font-semibold">
            Personal Project
          </p>
          <h1 className="text-4xl md:text-5xl font-bold leading-tight">
            NjordStream
          </h1>
          <p className="text-xl text-muted-foreground">
            Exploring Vessel Movements with Maritime Data and Stream Processing
          </p>
          <p className="text-primary">
            Java, Spring Boot, Apache Kafka, Apache Flink, Elasticsearch,
            Kibana, Docker
          </p>
          <div className="flex flex-wrap gap-4 pt-2">
            <a
              href="https://github.com/AditFadhillah/NjordStream"
              target="_blank"
              rel="noopener noreferrer"
              className="cosmic-button"
            >
              Source Code
            </a>
          </div>
        </section>

        <section className="space-y-4">
          <ProjectImage
            src="/Fadhillah-Portfolio/images/njordstream/showcase2.png"
            alt="Kibana map showing vessel movements around Denmark"
            className="w-full rounded-xl border border-border"
          />
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold">Overview</h2>
          <p className="text-muted-foreground leading-relaxed">
            NjordStream is a local maritime telemetry project that replays
            recorded Automatic Identification System (AIS) data. Vessel
            positions travel through a streaming pipeline into Elasticsearch,
            where Kibana Maps makes it possible to explore their movements over
            time. The project uses both synthetic examples and recorded vessel
            positions from the Danish Maritime Authority.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold">Motivation</h2>
          <p className="text-muted-foreground leading-relaxed">
            I wanted to explore how an event-driven system handles a large,
            continuously changing dataset. Maritime tracking offered a practical
            way to learn about message brokers, stream processing and
            geographical visualization while working with real-world data.
          </p>
        </section>

        <section className="space-y-6">
          <h2 className="text-2xl font-bold">Features</h2>

          <div className="space-y-3">
            <h3 className="text-xl font-semibold">Data Replay</h3>
            <p className="text-muted-foreground">
              A Spring Boot service reads AIS CSV records one at a time and
              publishes valid positions to Kafka. Its REST API can start and
              stop replay, adjust the speed and report progress. Invalid
              records are sent to a dead-letter topic.
            </p>
            <ProjectImage
              src="/Fadhillah-Portfolio/images/njordstream/server.png"
              alt="Swagger interface showing AIS replay API controls"
              className="w-full rounded-xl border border-border"
            />
          </div>

          <div className="space-y-3">
            <h3 className="text-xl font-semibold">Vessel Movement Maps</h3>
            <p className="text-muted-foreground">
              Kibana Maps displays indexed positions and lets users filter
              vessels by MMSI, colour them and explore past positions
              using a time slider. Synthetic demos make it easier to follow a
              small number of vessels before exploring real data.
            </p>
            <ProjectImage
              src="/Fadhillah-Portfolio/images/njordstream/showcase1.png"
              alt="Kibana map showing three vessels in different colours"
              className="w-full rounded-xl border border-border"
            />
          </div>

          <div className="space-y-3">
            <h3 className="text-xl font-semibold">Local Pipeline Monitoring</h3>
            <p className="text-muted-foreground">
              The Kafka UI and Flink dashboard provide a view of the local
              broker and processing job, helping make the stages of the
              pipeline easier to inspect.
            </p>
            <ProjectImage
              src="/Fadhillah-Portfolio/images/njordstream/apache_kafka.png"
              alt="Kafka UI showing the local broker"
              className="w-full rounded-xl border border-border"
            />
            <ProjectImage
              src="/Fadhillah-Portfolio/images/njordstream/apache_flink.png"
              alt="Flink dashboard showing the running AIS processing job"
              className="w-full rounded-xl border border-border"
            />
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold">Technical Architecture</h2>
          <p className="text-muted-foreground">
            Each position passes through the following stages, from the source
            file to the map. The numbered flow and the dead-letter path are
            part of the current implementation.
          </p>
          <figure className="rounded-xl border border-border bg-card p-5 space-y-4">
            <figcaption className="font-semibold">
              AIS position pipeline
            </figcaption>
            <ol className="grid gap-3 md:grid-cols-5">
              <li className="rounded-lg border border-border p-3 space-y-1">
                <p className="text-sm font-semibold text-primary">1. CSV</p>
                <p className="text-sm text-muted-foreground">
                  Synthetic or Danish Maritime Authority data
                </p>
              </li>
              <li className="rounded-lg border border-border p-3 space-y-1">
                <p className="text-sm font-semibold text-primary">2. Ingestion</p>
                <p className="text-sm text-muted-foreground">
                  Spring Boot parses, validates and replays
                </p>
              </li>
              <li className="rounded-lg border border-border p-3 space-y-1">
                <p className="text-sm font-semibold text-primary">3. Kafka</p>
                <p className="text-sm text-muted-foreground">
                  ais.positions.raw, keyed by MMSI
                </p>
              </li>
              <li className="rounded-lg border border-border p-3 space-y-1">
                <p className="text-sm font-semibold text-primary">4. Flink</p>
                <p className="text-sm text-muted-foreground">
                  Event-time processing and indexing
                </p>
              </li>
              <li className="rounded-lg border border-border p-3 space-y-1">
                <p className="text-sm font-semibold text-primary">5. Map</p>
                <p className="text-sm text-muted-foreground">
                  Elasticsearch positions in Kibana Maps
                </p>
              </li>
            </ol>
            <p className="text-sm text-muted-foreground">
              Invalid rows branch from ingestion to the Kafka topic{" "}
              <code>ais.positions.dlq</code>. Docker Compose runs the local
              services; PostgreSQL/PostGIS is reserved for planned features.
            </p>
          </figure>

          <div className="space-y-3">
            <h3 className="text-xl font-semibold">From CSV to Kafka</h3>
            <p className="text-muted-foreground leading-relaxed">
              A Java virtual thread reads the file line by line. The parser
              supports both the archive timestamp format and the synthetic
              sample format, treats timestamps as UTC, and handles placeholder
              values such as &quot;Unknown&quot;. Validated records become
              immutable <code>VesselPositionEvent</code> objects containing
              the MMSI, timestamp, coordinates and optional vessel details.
              The replay clock uses the gap between event timestamps and a
              configurable speed; a speed of zero runs without pacing.
            </p>
            <p className="text-sm text-muted-foreground">
              Replay clock excerpt from the ingestion service (the original
              wraps the sleep call in interruption handling):
            </p>
            <pre className="overflow-x-auto rounded-xl border border-border bg-card p-4 text-sm">
              <code>{replayClockExample}</code>
            </pre>
          </div>

          <div className="space-y-3">
            <h3 className="text-xl font-semibold">Event Time and Indexing</h3>
            <p className="text-muted-foreground leading-relaxed">
              Flink reads the raw Kafka topic, assigns event timestamps and
              uses a 15-second bounded-out-of-orderness watermark. It writes
              each position to an Elasticsearch index named by its UTC date.
              The index maps <code>location</code> as a <code>geo_point</code>{" "}
              and <code>mmsi</code> as a keyword, enabling geographic display
              and filtering. A document ID combining MMSI and timestamp means
              replaying the same position overwrites that document.
            </p>
            <p className="text-sm text-muted-foreground">
              The stream processor assigns each event its recorded timestamp
              and allows up to 15 seconds of out-of-order arrival:
            </p>
            <pre className="overflow-x-auto rounded-xl border border-border bg-card p-4 text-sm">
              <code>{flinkExample}</code>
            </pre>
            <p className="text-sm text-muted-foreground">
              The Elasticsearch sink uses the UTC date for the index and
              combines the vessel ID and timestamp for the document ID:
            </p>
            <pre className="overflow-x-auto rounded-xl border border-border bg-card p-4 text-sm">
              <code>{documentIdExample}</code>
            </pre>
          </div>
          <ProjectImage
            src="/Fadhillah-Portfolio/images/njordstream/NjordStream_data_1.png"
            alt="Kibana data view for indexed AIS positions"
            className="w-full rounded-xl border border-border"
          />
          <p className="text-sm text-muted-foreground">
            Flink checkpoints are enabled, but the current Elasticsearch sink
            sends one HTTP request per event and does not provide transactional
            end-to-end exactly-once delivery.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold">Engineering Challenges</h2>
          <div className="space-y-3 text-muted-foreground leading-relaxed">
            <p>
              <strong className="text-foreground">Large inputs:</strong> A
              full-day archive can be several gigabytes. Streaming the file
              avoids holding it all in memory, and a replay limit makes it
              possible to test a smaller portion first. A row limit covers the
              beginning of the file, not a whole day for selected vessels.
            </p>
            <p>
              <strong className="text-foreground">Visualizing time:</strong>{" "}
              AIS reports arrive at different intervals. A map time window
              needs to cover enough reports to show movement, while an
              absolute date range and the displayed time zone matter when
              viewing recorded positions.
            </p>
            <p>
              <strong className="text-foreground">Local trade-offs:</strong>{" "}
              The separate services make the pipeline easier to inspect but
              compete for memory on a laptop. The per-event HTTP sink is also
              a throughput bottleneck for a full-day replay.
            </p>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold">Status and Next Steps</h2>
          <p className="text-muted-foreground">
            The initial replay-to-map pipeline works locally with synthetic and
            recorded AIS data. It is not a live AIS feed. Planned next steps
            include improving indexing throughput, geofencing, signal-loss
            detection and alert management.
          </p>
        </section>

        <section className="space-y-6">
          <h2 className="text-2xl font-bold">Tech Stack and Methodologies</h2>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="space-y-3">
              <h3 className="text-xl font-semibold">Tech Stack</h3>
              <ul className="list-disc pl-5 space-y-2 text-muted-foreground">
                <li><strong className="text-foreground">Language:</strong> Java 21, records and virtual threads; Java 17-compatible Flink job.</li>
                <li><strong className="text-foreground">Backend and API:</strong> Spring Boot, Spring Web, Spring Kafka, REST and Springdoc OpenAPI / Swagger UI.</li>
                <li><strong className="text-foreground">Messaging:</strong> Apache Kafka and Kafka UI.</li>
                <li><strong className="text-foreground">Stream processing:</strong> Apache Flink DataStream API and Kafka connector.</li>
                <li><strong className="text-foreground">Search and visualization:</strong> Elasticsearch and Kibana Maps.</li>
                <li><strong className="text-foreground">Infrastructure and build:</strong> Docker Compose, Maven, Maven Wrapper and Make.</li>
                <li><strong className="text-foreground">Testing:</strong> JUnit and AssertJ for parser and validation tests.</li>
                <li><strong className="text-foreground">Data:</strong> Synthetic AIS CSVs and Danish Maritime Authority archive data.</li>
                <li><strong className="text-foreground">Future persistence:</strong> PostgreSQL and PostGIS are configured for planned geofences and alerts.</li>
              </ul>
            </div>
            <div className="space-y-3">
              <h3 className="text-xl font-semibold">Methodologies</h3>
              <ul className="list-disc pl-5 space-y-2 text-muted-foreground">
                <li><strong className="text-foreground">Event-driven architecture:</strong> Separate ingestion, messaging, processing and visualization stages.</li>
                <li><strong className="text-foreground">Streaming and replay:</strong> Read large CSVs incrementally and replay records at configurable speeds.</li>
                <li><strong className="text-foreground">Data quality:</strong> Validate vessel positions and route rejected rows to a dead-letter topic.</li>
                <li><strong className="text-foreground">Event-time processing:</strong> Assign recorded timestamps and watermarks for out-of-order events.</li>
                <li><strong className="text-foreground">Repeatable indexing:</strong> Use MMSI and timestamp as document IDs so duplicate replays overwrite matching positions.</li>
                <li><strong className="text-foreground">Incremental validation:</strong> Test parsing and explore the end-to-end pipeline using small synthetic samples and bounded real-data replays.</li>
                <li><strong className="text-foreground">Local observability:</strong> Inspect Kafka topics, Flink jobs, replay status and indexed positions through their respective interfaces.</li>
              </ul>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
