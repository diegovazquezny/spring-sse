import type { BookEvent, AuthorEvent, PublisherEvent } from "./types";
import s from "./Dashboard.module.css";

export function BookWidget({
  loading,
  bookEvent,
}: {
  loading: boolean;
  bookEvent: BookEvent | null;
}) {
  return (
    <div className={s.WidgetContainer}>
      {loading ? (
        "Loading..."
      ) : (
        <>
          <h2>Book</h2>
          <p>{bookEvent?.name}</p>
          <p>Author ID: {bookEvent?.authorId}</p>
          <p>Page Count: {bookEvent?.pageCount}</p>
        </>
      )}
    </div>
  );
}

export function AuthorWidget({
  loading,
  authorEvent,
}: {
  loading: boolean;
  authorEvent: AuthorEvent | null;
}) {
  return (
    <div className={s.WidgetContainer}>
      {loading ? (
        "Loading..."
      ) : (
        <>
          <h2>Author</h2>
          <p>
            {authorEvent?.firstName} {authorEvent?.lastName}
          </p>
        </>
      )}
    </div>
  );
}

export function PublisherWidget({
  loading,
  publisherEvent,
}: {
  loading: boolean;
  publisherEvent: PublisherEvent | null;
}) {
  return (
    <div className={s.WidgetContainer}>
      {loading ? (
        "Loading..."
      ) : (
        <>
          <h2>Publisher</h2>
          <p>{publisherEvent?.name}</p>
        </>
      )}
    </div>
  );
}
