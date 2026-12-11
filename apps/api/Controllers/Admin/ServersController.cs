using API.DTO;
using API.Models;
using API.Services;
using API.Utilities;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace API.Controllers.Admin;

/// <summary>
///     Routes for servers only accessible to administrators.
/// </summary>
[ApiController]
[Route("api/admin/servers")]
[Authorize(Roles = $"{nameof(UserRole.Admin)},{nameof(UserRole.SuperAdmin)}")]
public sealed class ServersController(ServerService servers) : ControllerBase
{
    /// <summary>
    ///     Lists all servers in the system.
    /// </summary>
    [HttpGet("servers")]
    public async Task<ActionResult<PaginationDto.Response<ServerModel>>> List([FromQuery] PaginationDto.Request pagination)
    {
        return Ok(PaginationUtility.ListToResponse(await servers.ListServersAsync(pagination)));
    }
}