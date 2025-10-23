using System.ComponentModel.DataAnnotations;

namespace ProductApi.Application.DTOs.Requests
{
    public class CreateProductRequest
    {
        [Required(ErrorMessage = "Ürün adı zorunludur")]
        [StringLength(100, ErrorMessage = "Ürün adı 100 karakteri geçemez")]
        public string Name { get; set; } = string.Empty;

        [StringLength(500, ErrorMessage = "Açıklama 500 karakteri geçemez")]
        public string Description { get; set; } = string.Empty;

        [Range(0.01, double.MaxValue, ErrorMessage = "Fiyat 0'dan büyük olmalı")]
        public decimal Price { get; set; }

        [Range(0, int.MaxValue, ErrorMessage = "Stok 0'dan küçük olamaz")]
        public int Stock { get; set; }
    }
}