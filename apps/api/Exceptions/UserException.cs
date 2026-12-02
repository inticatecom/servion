namespace API.Exceptions;

/// <summary>
///     An exception relating to an error with the user process.
/// </summary>
internal sealed class UserException(int code, string message) : BaseException(code, message);