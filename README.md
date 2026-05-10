# Trip Tracker Site

A web application for creating, saving, viewing, editing, and deleting trip records. Each trip can include a title, date range, overall rating, people who joined, and places visited.

Live demo: https://trip-tracker-2vl7.onrender.com/

## Features

- Add new trip entries
- Store trip title, start date, end date, and rating
- Add multiple people to a trip
- Add multiple places visited, including place rating and extra notes
- View saved trips in a side dashboard
- Edit existing trips
- Delete trips
- Save trip data using SQLite

## Tech Stack

- ASP.NET Core Razor Pages
- C#
- Entity Framework Core
- SQLite
- JavaScript
- HTML/CSS
- Docker
- Render deployment

## Project Structure

```text
Trip-Tracker-Site/
├── myApp/
│   ├── Data/
│   │   └── AppDbContext.cs
│   ├── Models/
│   │   ├── Trip.cs
│   │   ├── TripDtos.cs
│   │   ├── TripPerson.cs
│   │   └── TripPlace.cs
│   ├── Pages/
│   │   └── Index.cshtml
│   ├── wwwroot/
│   │   ├── css/site.css
│   │   └── js/site.js
│   ├── Program.cs
│   └── myApp.csproj
├── Dockerfile
├── render.yaml
└── README.md
