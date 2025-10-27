using ProductApi.Core.Entities;

namespace ProductApi.Core.Interfaces
{
    public interface IProductRepository
    {
        Task<IEnumerable<Product>> GetAllAsync();
        Task<Product?> GetByIdAsync(int id);
        Task<Product> CreateAsync(Product product);
        Task<Product?> UpdateAsync(Product product);
        Task<bool> DeleteAsync(int id);
        Task<List<Product>> GetByIdRangeAsync(int fromId, int toId, CancellationToken cancellationToken = default);
    }
}