using Microsoft.EntityFrameworkCore;
using myApp.Models;

namespace myApp.Data;

public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options)
    {
    }

    public DbSet<Trip> Trips => Set<Trip>();
    public DbSet<TripPerson> TripPeople => Set<TripPerson>();
    public DbSet<TripPlace> TripPlaces => Set<TripPlace>();
}
