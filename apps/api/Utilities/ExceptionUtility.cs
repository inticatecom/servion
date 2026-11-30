using System.Diagnostics;
using API.Exceptions;
using Microsoft.AspNetCore.Diagnostics;
using Microsoft.AspNetCore.Mvc;

namespace API.Utilities;

/// <summary>
///     The exception handler to automatically catch all thrown exceptions for HTTP requests.
/// </summary>
public sealed class GlobalExceptionHandler(
    IProblemDetailsService problemDetails,
    ILogger<GlobalExceptionHandler> logger
) : IExceptionHandler
{
    public async ValueTask<bool> TryHandleAsync(
        HttpContext context,
        Exception exception,
        CancellationToken cancellationToken
    )
    {
        if (exception is not BaseException)
        {
            logger.LogError(
                exception,
                "Unhandled exception for {Method} {Path}. Trace ID: {TraceId}",
                context.Request.Method,
                context.Request.Path,
                Activity.Current?.Id ?? context.TraceIdentifier
            );
        }

        var actualException = exception is BaseException baseException
            ? baseException
            : new BaseException(500, "Internal server error.");

        context.Response.StatusCode = actualException.Code;

        return await problemDetails.TryWriteAsync(new ProblemDetailsContext
        {
            HttpContext = context,
            ProblemDetails = new ProblemDetails
            {
                Status = actualException.Code,
                Detail = actualException.Message
            }
        });
    }
}
