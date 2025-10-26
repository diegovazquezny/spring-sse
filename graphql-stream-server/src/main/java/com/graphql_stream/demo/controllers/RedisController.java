package com.graphql_stream.demo.controllers;

import java.util.AbstractMap.SimpleEntry;
import java.util.List;
import java.util.Map;
import java.util.concurrent.TimeUnit;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

// https://redis.io/learn/develop/java/redis-and-spring-course/lesson_2

@RestController
@RequestMapping("/api/redis")
public class RedisController {

  @Autowired
  private RedisTemplate<String, List<String>> template;
  private static final String STRING_KEY_PREFIX = "redi2read:strings:";

  @PostMapping("/push")
  @ResponseStatus(HttpStatus.CREATED)
  public Map.Entry<String, List<String>> rPushString(@RequestBody Map.Entry<String, List<String>> kvp) {
    template.opsForList().rightPush(STRING_KEY_PREFIX + kvp.getKey(), kvp.getValue());

    return kvp;
  }

  @GetMapping("/pop/{key}")
  public Map.Entry<String, String> getString(@PathVariable("key") String key) {
    List<String> value = template.opsForList().rightPop(STRING_KEY_PREFIX + key, 10, TimeUnit.SECONDS);
    
    if (value == null) {
      throw new ResponseStatusException(HttpStatus.NOT_FOUND, "key not found");
    }

    String top = value.getFirst();

    return new SimpleEntry<>(key, top);

  }
}
