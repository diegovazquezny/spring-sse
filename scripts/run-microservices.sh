#!/bin/bash

(cd microservices & npm run start-author &
 npm run start-publisher &
 npm run start-book &)
