#!/bin/bash

(cd .. & 
npm run start-author &
npm run start-publisher &
npm run start-book &)
