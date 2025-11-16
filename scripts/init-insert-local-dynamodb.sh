#!/bin/bash

aws dynamodb create-table \
  --endpoint-url http://localhost:8000 \
  --table-name Todos \
  --attribute-definitions \
      AttributeName=TodoID,AttributeType=S \
  --key-schema \
      AttributeName=TodoID,KeyType=HASH \
  --provisioned-throughput ReadCapacityUnits=5,WriteCapacityUnits=5