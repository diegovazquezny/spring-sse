package com.graphql_stream.demo.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.reactive.function.client.WebClient;

import com.graphql_stream.demo.models.Author;
import com.graphql_stream.demo.models.Book;
import com.graphql_stream.demo.models.Publisher;

import reactor.core.publisher.Flux;
import reactor.core.publisher.Mono;

@Service
public class APIService {

  private final WebClient webClient;

  @Autowired
  public APIService(WebClient webClient) {
    this.webClient = webClient;
  }

  public Mono<Book> getBook(String id) {
    return webClient.get()
        .uri("http://localhost:3001/book/{id}", id)
        .retrieve()
        .bodyToMono(Book.class);
  }

  public Mono<Author> getAuthor(String id) {
    return webClient.get()
        .uri("http://localhost:3000/author/{id}", id)
        .retrieve()
        .bodyToMono(Author.class);
  }

  public Mono<Publisher> getPublisher(String id) {
    return webClient.get()
        .uri("http://localhost:3002/publisher/{id}", id)
        .retrieve()
        .bodyToMono(Publisher.class);
  }

  public Flux<Object> getAllData(String bookId, String authorId, String publisherId) {
    Mono<Book> bookMono = getBook(bookId);
    Mono<Author> authorMono = getAuthor(authorId);
    Mono<Publisher> publisherMono = getPublisher(publisherId);

    return Flux.merge(bookMono, authorMono, publisherMono).cast(Object.class);
  }
}
