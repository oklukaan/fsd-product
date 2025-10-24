using MediatR;
using ProductApi.Application.DTOs.Responses;  
using ProductApi.Core.Interfaces;

namespace ProductApi.Application.Features.Products.Queries
{
    public class GetAllProductsQuery : IRequest<List<ProductResponse>>  
    {
    }

    public class GetAllProductsQueryHandler : IRequestHandler<GetAllProductsQuery, List<ProductResponse>>
    {
        private readonly IProductRepository _productRepository;

        public GetAllProductsQueryHandler(IProductRepository productRepository)
        {
            _productRepository = productRepository;
        }

        public async Task<List<ProductResponse>> Handle(GetAllProductsQuery request, CancellationToken cancellationToken)
        {
            var products = await _productRepository.GetAllAsync();
            
            return products.Select(p => new ProductResponse
            {
                Id = p.Id,
                Name = p.Name,
                Description = p.Description,
                Price = p.Price,
                Stock = p.Stock,
                ImageUrl =p.ImageUrl
            }).ToList();
        }
    }
}