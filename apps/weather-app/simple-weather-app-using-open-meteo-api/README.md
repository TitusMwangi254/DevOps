# Weather App

## Description

This is a Dockerized weather application created using vite react that uses the Open-Meteo API to fetch and display weather data for a given location.  
The app is fully containerized, so it can run anywhere Docker is installed.

## How to Run

### 1. Using Docker

## Pull the pre-built image from Docker Hub

docker pull mwas24/weather-app:v3

## Build the Docker image locally:

docker build -t weather-app:v3 .

## Run the container:

docker run -p 8080:80 weather-app:v3

The app will be accessible at http://localhost:8080
