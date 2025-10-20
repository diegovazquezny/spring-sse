#!/bin/bash

if [ $# -eq 0 ]; then
  echo "No port provided. Exiting."
  exit 1
fi

lsof -i :"$1" | grep LISTEN | awk '{print $2}' | xargs kill -9
