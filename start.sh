#!/bin/bash

pushd backend
npm run dev &
popd

pushd frontend
npm start
popd
