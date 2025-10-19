package com.graphql_stream.demo;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.graphql.data.method.annotation.Argument;
import org.springframework.graphql.data.method.annotation.QueryMapping;
import org.springframework.graphql.data.method.annotation.SchemaMapping;
import org.springframework.stereotype.Controller;
import org.springframework.web.reactive.function.client.WebClient;

@Controller
public class BookController {

  private final WebClient webClient;

  @Autowired
  public BookController(WebClient webClient) {
    this.webClient = webClient;
  }

  private Book getBook(String id) {
    return webClient.get()
        .uri("http://localhost:3001/book/{id}", id)
        .retrieve()
        .bodyToMono(Book.class)
        .block();
  }

  private Author getAuthor(String id) {
    return webClient.get()
        .uri("http://localhost:3000/author/{id}", id)
        .retrieve()
        .bodyToMono(Author.class)
        .block();
  }

  private Publisher getPublisher(String id) {
    return webClient.get()
        .uri("http://localhost:3002/publisher/{id}", id)
        .retrieve()
        .bodyToMono(Publisher.class)
        .block();
  }

  @QueryMapping
  public Book bookById(@Argument String id) {
    return getBook(id);
  }

  @SchemaMapping
  public Author author(Book book) {
    return getAuthor(book.authorId());
  }

  @SchemaMapping
  public Publisher publisher(Book book) {
    return getPublisher(book.publisherId());
  }
}
