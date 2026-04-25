namespace myApp.Models;

public class TripPlace
{
    public int Id { get; set; }
    public int TripId { get; set; }
    public Trip? Trip { get; set; }
    public string Name { get; set; } = string.Empty;
    public string Rating { get; set; } = string.Empty;
    public string Info { get; set; } = string.Empty;
}
