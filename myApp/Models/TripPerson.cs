namespace myApp.Models;

public class TripPerson
{
    public int Id { get; set; }
    public int TripId { get; set; }
    public Trip? Trip { get; set; }
    public string Name { get; set; } = string.Empty;
}
