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
}