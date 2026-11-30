using API.Models;
using Microsoft.AspNetCore.Identity;

namespace API.Utilities;

public static class RoleUtility
{
    public async static Task SeedRolesAsync(IServiceProvider services)
    {
        var manager = services.GetRequiredService<RoleManager<IdentityRole<Guid>>>();

        foreach (var roleName in Enum.GetNames<UserRole>())
        {
            if (await manager.RoleExistsAsync(roleName))
            {
                continue;
            }

            var result = await manager.CreateAsync(new IdentityRole<Guid>(roleName));
            if (!result.Succeeded)
            {
                throw new InvalidOperationException($"Failed to create role '{roleName}' in database.");
            }
        }
    }
}