using Application.Activities.DTOs;
using Application.Core;
using AutoMapper;
using Domain;
using MediatR;
using Persistence;

namespace Application.Activities.Commands;

public class EditActivity
{
    public class Command : IRequest
    {
        public required EditActivityDto ActivityDto { get; set; }
    }

    public class Handler(ApplicationDbContext context, IMapper mapper) : IRequestHandler<Command>
    {
        public async Task Handle(Command request, CancellationToken cancellationToken)
        {
            var activity = await context.Activities.FindAsync([request.ActivityDto.Id], cancellationToken)
                ?? throw new NotFoundException(nameof(Activity), request.ActivityDto.Id);

            // Only the DTO's fields are copied; server-owned fields (e.g. IsCancelled) are left untouched.
            mapper.Map(request.ActivityDto, activity);

            await context.SaveChangesAsync(cancellationToken);
        }
    }
}
