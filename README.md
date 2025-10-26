
### Start Microservices

```
./scripts/run-microservices.sh
```

OR

Run each command in a seperate terminal

```
npm run start-book
```

```
npm run start-author
```

```
npm run start-publisher
```

### Start Java GQL Server

```
./scripts/run-graphql.sh
```

### Start Client

```
./scripts/run-client.sh
```

### Run Queries in Graphiql

http://localhost:8080/graphiql?path=/graphql

#### Sample query
```
query bookDetails {
  bookById(id: "book-1") {
    id
    name
    pageCount
    author {
      id
      firstName
      lastName
    }
    publisher {
      id
      name
    }
  }
}
```

### Run Redis in Docker
docker build -t redis ./docker/redis
docker run -d -p 6379:6379 redis

### Resources
[Redis and Spring Course](https://redis.io/learn/develop/java/redis-and-spring-course/lesson_2)

[Redis - BRPOP](https://redis.io/docs/latest/commands/brpop/)

[Redis - List operations](https://docs.spring.io/spring-data/redis/docs/current/api/org/springframework/data/redis/core/ListOperations.html#rightPop(K,long,java.util.concurrent.TimeUnit))

