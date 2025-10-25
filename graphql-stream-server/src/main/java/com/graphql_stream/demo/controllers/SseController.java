package com.graphql_stream.demo.controllers;

import java.util.UUID;

import org.springframework.http.codec.ServerSentEvent;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import com.graphql_stream.demo.service.APIService;

import reactor.core.publisher.Flux;

@RestController
public class SseController {

  private final APIService apiService;

  public SseController(
      APIService apiService) {
    this.apiService = apiService;
  }

  @GetMapping("/sse-stream")
  public Flux<ServerSentEvent<Object>> sseStream() {
    return apiService.getAllData("book-1", "author-1", "publisher-1")
        .map(data -> ServerSentEvent.<Object>builder()
            .id(UUID.randomUUID().toString())
            .event("message")
            .data(data)
            .build());
  }
}
