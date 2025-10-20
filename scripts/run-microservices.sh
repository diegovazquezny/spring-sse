#!/bin/bash

(npm run start-author &
npm run start-publisher &
npm run start-book &)
