namespace Application.Activities.DTOs;

/// <summary>
/// Client-editable activity fields shared by create and edit requests.
/// Properties default to empty values (rather than being <c>required</c>) so a missing field
/// is reported by the validators with a friendly message instead of a JSON deserialization error.
/// </summary>
public class BaseActivityDto
{
    public string Title { get; set; } = string.Empty;
    public DateTime Date { get; set; }
    public string Description { get; set; } = string.Empty;
    public string Category { get; set; } = string.Empty;
    public string City { get; set; } = string.Empty;
    public string Venue { get; set; } = string.Empty;
    public double Latitude { get; set; }
    public double Longitude { get; set; }
}
