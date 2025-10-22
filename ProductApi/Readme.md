## Backend Kurulumu


# Önemli
appsettings.json içindeki `DefaultConnection` database url kendi veritabanınza göre ayarlamanız gerekir db pw ve db user 

1. `cd ProductApi`
2. `dotnet restore`
3. `dotnet ef database update`
4. `dotnet run`
5. Swagger: http://localhost:5222/swagger