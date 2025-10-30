import { useEffect, useState } from "react";
import s from "./Dashboard.module.css";
import type { Events } from "./types";
import { BookWidget, AuthorWidget, PublisherWidget } from "./Widgets";

let evtSource: EventSource | null = new EventSource(
  "http://localhost:8080/sse-stream"
);

const initialEvents: Events = {
  bookEvent: null,
  authorEvent: null,
  publisherEvent: null,
};

export default function Dashboard() {
  const [events, setEvents] = useState<Events>(initialEvents);

  useEffect(() => {
    if (!evtSource) {
      console.error("EventSource is not initialized.");
      return;
    }

    evtSource.onopen = (event) => {
      console.log("Connection to SSE opened:", event);
    };

    evtSource.onmessage = (event) => {
      const eventData = JSON.parse(event.data);
      console.log("Received SSE message:", eventData);
      if (eventData.id.match(/book/)) {
        setEvents((prev) => ({ ...prev, bookEvent: eventData }));
      } else if (eventData.id.match(/author/)) {
        setEvents((prev) => ({ ...prev, authorEvent: eventData }));
      } else if (eventData.id.match(/publisher/)) {
        setEvents((prev) => ({ ...prev, publisherEvent: eventData }));
      }

      return () => {
        evtSource?.close();
      };
    };
  }, []);

  useEffect(() => {
    if (events.bookEvent && events.authorEvent && events.publisherEvent) {
      console.log("All events received, closing SSE connection.");
      evtSource?.close();
      evtSource = null;
    }
  }, [events]);

  useEffect(() => {
    const requestOptions = {
      method: "GET",
    };

    fetch("http://localhost:8080/api/redis/pop/name", requestOptions)
      .then((response) => response.text())
      .then((result) => console.log("BRPOP ===>", result))
      .catch((error) => console.error(error));
  }, []);

  return (
    <div className={s.DashboardContainer}>
      <BookWidget loading={!events.bookEvent} bookEvent={events.bookEvent} />
      <AuthorWidget
        loading={!events.authorEvent}
        authorEvent={events.authorEvent}
      />
      <PublisherWidget
        loading={!events.publisherEvent}
        publisherEvent={events.publisherEvent}
      />
    </div>
  );
}
