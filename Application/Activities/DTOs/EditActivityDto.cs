namespace Application.Activities.DTOs;

/// <summary>Request body for editing an existing activity.</summary>
public class EditActivityDto : BaseActivityDto
{
    public string Id { get; set; } = string.Empty;
}
