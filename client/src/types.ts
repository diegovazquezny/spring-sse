export interface BaseEvent {
  id: string;
  duration: number;
}

export interface BookEvent extends BaseEvent {
  name: string;
  pageCount: number;
  authorId: string;
  publisherId: string;
}

export interface AuthorEvent extends BaseEvent {
  firstName: string;
  lastName: string;
}

export interface PublisherEvent extends BaseEvent {
  name: string;
}

export interface Events {
  bookEvent: BookEvent | null;
  authorEvent: AuthorEvent | null;
  publisherEvent: PublisherEvent | null;
}
