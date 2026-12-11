using API.DTO;
using API.Models;
using API.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace API.Controllers.Admin;

/// <summary>
///     Routes for interacting with environments that are only available to administrators.
/// </summary>
[ApiController]
[Route("api/admin/environments")]
[Authorize(Roles = $"{nameof(UserRole.Admin)},{nameof(UserRole.SuperAdmin)}")]
public sealed class EnvironmentsController(EnvironmentService environments)
    : ControllerBase
{
    /// <summary>
    ///     Lists all the environments that exist within the system.
    /// </summary>
    [HttpGet]
    public async Task<ActionResult<PaginationDto.Response<EnvironmentModel>>> List([FromQuery] PaginationDto.Request pagination)
    {
        var results = await environments.ListEnvironmentsAsync();

        return Ok(new PaginationDto.Response<EnvironmentModel>(
            results,
            TotalItems: results.TotalItemCount,
            TotalPages: results.PageCount,
            Page: results.PageNumber
        ));
    }

    /// <summary>
    ///     Creates a new environment in the system.
    /// </summary>
    [HttpPost]
    public async Task<IActionResult> Create([FromBody] EnvironmentDto.Create request)
    {
        await environments.CreateEnvironmentAsync(request.Data);
        return Created();
    }

    /// <summary>
    ///     Deletes the provided environment if it exists.
    /// </summary>
    [HttpDelete]
    public async Task<IActionResult> Delete([FromBody] EnvironmentDto.Delete request)
    {
        await environments.DeleteEnvironmentAsync(request.Id);
        return Ok();
    }
}