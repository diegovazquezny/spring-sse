package com.graphql_stream.demo.controllers;

import java.time.Duration;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.graphql.data.method.annotation.Argument;
import org.springframework.graphql.data.method.annotation.QueryMapping;
import org.springframework.graphql.data.method.annotation.SchemaMapping;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.reactive.function.client.WebClient;

import com.graphql_stream.demo.models.Author;
import com.graphql_stream.demo.models.Book;
import com.graphql_stream.demo.models.Publisher;
import com.graphql_stream.demo.models.Review;

import reactor.core.publisher.Mono;

@Controller
@CrossOrigin(origins = "http://localhost:5173")
public class BookController {

  private final WebClient webClient;

  @Autowired
  public BookController(WebClient webClient) {
    this.webClient = webClient;
  }

  private Mono<Book> getBook(String id) {
    return webClient.get()
        .uri("http://localhost:3001/book/{id}", id)
        .retrieve()
        .bodyToMono(Book.class);
  }

  private Mono<Author> getAuthor(String id) {
    return webClient.get()
        .uri("http://localhost:3000/author/{id}", id)
        .retrieve()
        .bodyToMono(Author.class);
  }

  private Mono<Publisher> getPublisher(String id) {
    return webClient.get()
        .uri("http://localhost:3002/publisher/{id}", id)
        .retrieve()
        .bodyToMono(Publisher.class);
  }

  private Mono<Review> getReview(String id) {
    return Mono.delay(Duration.ofSeconds(3)).thenReturn(new Review(id, "This is a review for book " + id));
  }

  @QueryMapping
  public Mono<Book> bookById(@Argument String id) {
    return getBook(id);
  }

  @SchemaMapping
  public Mono<Author> author(Book book) {
    return getAuthor(book.authorId());
  }

  @SchemaMapping
  public Mono<Publisher> publisher(Book book) {
    return getPublisher(book.publisherId());
  }

  @SchemaMapping
  public Mono<Review> review(Book book) {
    return getReview(book.id());
  }
}
