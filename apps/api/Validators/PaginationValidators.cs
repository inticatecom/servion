using API.DTO;
using FluentValidation;

namespace API.Validators;

/// <summary>
///     Request query parameter validator.
/// </summary>
internal sealed class PaginationRequestValidator : AbstractValidator<PaginationDto.Request>
{
    public PaginationRequestValidator()
    {
        RuleFor(x => x.Page).GreaterThanOrEqualTo(1);
        RuleFor(x => x.PageSize).InclusiveBetween(1, 100);
    }
}