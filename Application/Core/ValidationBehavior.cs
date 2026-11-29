using FluentValidation;
using MediatR;

namespace Application.Core;

/// <summary>
/// MediatR pipeline step that runs every registered validator for a request before its handler.
/// Throws <see cref="ValidationException"/> (mapped to HTTP 400 by the API) if any rule fails.
/// </summary>
public class ValidationBehavior<TRequest, TResponse>(IEnumerable<IValidator<TRequest>> validators)
    : IPipelineBehavior<TRequest, TResponse> where TRequest : notnull
{
    public async Task<TResponse> Handle(
        TRequest request, RequestHandlerDelegate<TResponse> next, CancellationToken cancellationToken)
    {
        if (!validators.Any()) return await next(cancellationToken);

        var context = new ValidationContext<TRequest>(request);
        var results = await Task.WhenAll(validators.Select(v => v.ValidateAsync(context, cancellationToken)));
        var failures = results.SelectMany(r => r.Errors).ToList();

        if (failures.Count != 0) throw new ValidationException(failures);

        return await next(cancellationToken);
    }
}
