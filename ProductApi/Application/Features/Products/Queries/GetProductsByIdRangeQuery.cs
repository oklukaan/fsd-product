// Application/Features/Products/Queries/GetProductsByIdRangeQuery.cs
using MediatR;
using ProductApi.Application.DTOs.Responses;
using ProductApi.Core.Interfaces;
namespace ProductApi.Application.Features.Products.Queries
{
    public class GetProductsByIdRangeQuery : IRequest<List<ProductResponse>>
    {
        public int FromId { get; }
        public int ToId { get; }

        public GetProductsByIdRangeQuery(int fromId, int toId)
        {
            FromId = fromId;
            ToId = toId;
        }
    }
}


namespace ProductApi.Application.Features.Products.Queries
{
    public class GetProductsByIdRangeQueryHandler : IRequestHandler<GetProductsByIdRangeQuery, List<ProductResponse>>
    {
        private readonly IProductRepository _productRepository;

        public GetProductsByIdRangeQueryHandler(IProductRepository productRepository)
        {
            _productRepository = productRepository;
        }

        public async Task<List<ProductResponse>> Handle(GetProductsByIdRangeQuery request, CancellationToken cancellationToken)
        {
            var products = await _productRepository.GetByIdRangeAsync(request.FromId, request.ToId, cancellationToken);

            return products.Select(p => new ProductResponse
            {
                Id = p.Id,
                Name = p.Name,
                Description = p.Description,
                Price = p.Price,
                Stock = p.Stock,
                ImageUrl = p.ImageUrl
            }).ToList();
        }
    }
}
