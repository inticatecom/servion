using API.DTO;
using API.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace API.Controllers;

// TODO: Store global data here (eg. all servers, not user specific).
[ApiController]
[Route("api/admin")]
[Authorize(Roles = $"{nameof(UserRole.Admin)},{nameof(UserRole.SuperAdmin)}")]
public sealed class AdminController : ControllerBase
{
    public IActionResult GetServers([FromQuery] PaginationDto.Request pagination)
    {
        // TODO: Use pagination in database query by using 'X.PagedList.EF' which adds method on database queries '.PaginateAsync(PaginationDto.Request)'.
        return Ok();
    }
}