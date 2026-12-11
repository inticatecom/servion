using API.DTO;
using X.PagedList;

namespace API.Utilities;

internal static class PaginationUtility
{
    public static PaginationDto.Response<T> ListToResponse<T>(IPagedList<T> list)
    {
        return new PaginationDto.Response<T>(
            list,
            TotalItems: list.TotalItemCount,
            TotalPages: list.PageCount,
            Page: list.PageNumber
        );
    }
}