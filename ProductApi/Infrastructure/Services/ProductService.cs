using ProductApi.Core.Interfaces;
using ProductApi.Core.Entities;

namespace ProductApi.Infrastructure.Services
{
    public class ProductService : IProductService
    {
        private readonly IProductRepository _productRepository;
        private readonly ICacheService _cacheService;
        private readonly ILogger<ProductService> _logger;

        public ProductService(IProductRepository productRepository, 
                            ICacheService cacheService,
                            ILogger<ProductService> logger)
        {
            _productRepository = productRepository;
            _cacheService = cacheService;
            _logger = logger;
        }

        public async Task<IEnumerable<Product>> GetAllProductsAsync()
        {
            var cacheKey = "products_all";
            
            _logger.LogInformation("Checking cache for products");
            var cachedProducts = await _cacheService.GetAsync<IEnumerable<Product>>(cacheKey);
            if (cachedProducts != null)
            {
                _logger.LogInformation("Returning products from cache");
                return cachedProducts;
            }

            _logger.LogInformation("Fetching products from database");
            var products = await _productRepository.GetAllAsync();
            
            _logger.LogInformation("Caching products for 5 minutes");
            await _cacheService.SetAsync(cacheKey, products, TimeSpan.FromMinutes(5));
            
            return products;
        }

        public async Task<Product?> GetProductByIdAsync(int id)
        {
            var cacheKey = $"product_{id}";
            
            var cachedProduct = await _cacheService.GetAsync<Product>(cacheKey);
            if (cachedProduct != null)
            {
                _logger.LogInformation("Returning product {ProductId} from cache", id);
                return cachedProduct;
            }

            _logger.LogInformation("Fetching product {ProductId} from database", id);
            var product = await _productRepository.GetByIdAsync(id);
            
            if (product != null)
            {
                _logger.LogInformation("Caching product {ProductId} for 5 minutes", id);
                await _cacheService.SetAsync(cacheKey, product, TimeSpan.FromMinutes(5));
            }
            
            return product;
        }

        public async Task<Product> CreateProductAsync(Product product)
        {
            _logger.LogInformation("Creating new product: {ProductName}", product.Name);
            var createdProduct = await _productRepository.CreateAsync(product);
            
            _logger.LogInformation("Clearing products cache");
            await _cacheService.RemoveAsync("products_all");
            
            return createdProduct;
        }

        public async Task<Product?> UpdateProductAsync(Product product)
        {
            _logger.LogInformation("Updating product {ProductId}", product.Id);
            var updatedProduct = await _productRepository.UpdateAsync(product);
            
            if (updatedProduct != null)
            {
                _logger.LogInformation("Clearing cache for product {ProductId}", product.Id);
                await _cacheService.RemoveAsync("products_all");
                await _cacheService.RemoveAsync($"product_{product.Id}");
            }
            
            return updatedProduct;
        }

        public async Task<bool> DeleteProductAsync(int id)
        {
            _logger.LogInformation("Deleting product {ProductId}", id);
            var result = await _productRepository.DeleteAsync(id);
            
            if (result)
            {
                _logger.LogInformation("Clearing cache for deleted product {ProductId}", id);
                await _cacheService.RemoveAsync("products_all");
                await _cacheService.RemoveAsync($"product_{id}");
            }
            
            return result;
        }
    }
}