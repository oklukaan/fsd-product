using ProductApi.Core.Entities;

namespace ProductApi.Core.Interfaces
{
    public interface ITokenService
    {
        string CreateToken(User user);
    }
}