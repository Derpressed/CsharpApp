namespace myApp.Models;

public class TripRequest
{
    public string Title { get; set; } = string.Empty;
    public string StartDate { get; set; } = string.Empty;
    public string EndDate { get; set; } = string.Empty;
    public string Rating { get; set; } = string.Empty;
    public List<string> People { get; set; } = [];
    public List<TripPlaceRequest> Places { get; set; } = [];
}

public class TripPlaceRequest
{
    public string Name { get; set; } = string.Empty;
    public string Rating { get; set; } = string.Empty;
    public string Info { get; set; } = string.Empty;
}

public class TripResponse
{
    public string Id { get; set; } = string.Empty;
    public string Title { get; set; } = string.Empty;
    public string StartDate { get; set; } = string.Empty;
    public string EndDate { get; set; } = string.Empty;
    public string Rating { get; set; } = string.Empty;
    public List<string> People { get; set; } = [];
    public List<TripPlaceResponse> Places { get; set; } = [];
}

public class TripPlaceResponse
{
    public string Name { get; set; } = string.Empty;
    public string Rating { get; set; } = string.Empty;
    public string Info { get; set; } = string.Empty;
}
