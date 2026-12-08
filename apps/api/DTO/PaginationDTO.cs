namespace API.DTO;

/// <summary>
///     Schemas for pagination data.
/// </summary>
public static class PaginationDto
{
    /// <summary>
    ///     Optional query parameters for paginating a response.
    /// </summary>
    public sealed record Request
    {
        public int Page { get; init; } = 1;
        public int PageSize { get; init; } = 25;
    }

    /// <summary>
    ///     The paginated data returns with the original data in a response.
    /// </summary>
    /// <param name="Data">The items for the current page.</param>
    /// <param name="Page">The current page.</param>
    /// <param name="PageSize">The amount of items to show per-page.</param>
    /// <param name="TotalItems">The total items to show.</param>
    /// <param name="TotalPages">The total pages to show.</param>
    /// <typeparam name="T">The data type.</typeparam>
    public sealed record Response<T>(
        IReadOnlyList<T> Data,
        int Page,
        int PageSize,
        int TotalItems,
        int TotalPages
    );
}