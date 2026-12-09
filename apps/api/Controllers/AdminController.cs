using API.DTO;
using API.Models;
using API.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace API.Controllers;

// TODO: Store global data here (eg. all servers, not user specific).
[ApiController]
[Route("api/admin")]
[Authorize(Roles = $"{nameof(UserRole.Admin)},{nameof(UserRole.SuperAdmin)}")]
public sealed class AdminController(ServerService servers) : ControllerBase
{
    [HttpGet("servers")]
    public async Task<ActionResult<PaginationDto.Response<ServerModel>>> GetServers([FromQuery] PaginationDto.Request pagination)
    {
        var results = await servers.ListServersAsync(pagination);

        return Ok(new PaginationDto.Response<ServerModel>(
            Data: results,
            TotalItems: results.TotalItemCount,
            TotalPages: results.PageCount,
            Page: results.PageNumber
        ));
    }
}