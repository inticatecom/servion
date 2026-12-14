using API.DTO;
using API.Models;
using API.Services;
using API.Utilities;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace API.Controllers.Admin;

/// <summary>
///     Routes for viewing & interacting with users globally on an administrative level.
/// </summary>
[ApiController]
[Route("api/admin/users")]
[Authorize(Roles = $"{nameof(UserRole.Admin)},{nameof(UserRole.SuperAdmin)}")]
public sealed class UsersController(UserService users) : ControllerBase
{
    [HttpGet]
    public async Task<ActionResult<PaginationDto.Response<UserModel>>> List([FromQuery] PaginationDto.Request pagination)
    {
        return PaginationUtility.ListToResponse(await users.ListUsersAsync(pagination));
    }
}