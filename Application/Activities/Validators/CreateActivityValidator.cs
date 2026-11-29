using Application.Activities.Commands;
using Application.Activities.DTOs;
using FluentValidation;

namespace Application.Activities.Validators;

public class CreateActivityValidator
    : BaseActivityValidator<CreateActivity.Command, CreateActivityDto>
{
    public CreateActivityValidator() : base(x => x.ActivityDto)
    {
        // Create only: editing an activity that has already happened must still be allowed.
        // Skipped when the date is missing, which the base "Date is required" rule already reports.
        // Dates arrive as UTC (normalized by the API's JSON converter), so compare against UtcNow.
        RuleFor(x => x.ActivityDto.Date)
            .GreaterThan(_ => DateTime.UtcNow).WithMessage("Date must be in the future")
            .When(x => x.ActivityDto.Date != default)
            .OverridePropertyName(nameof(CreateActivityDto.Date));
    }
}
