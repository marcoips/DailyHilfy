using DailyHilfy.Data;
using Microsoft.EntityFrameworkCore;
using DailyHilfy.Services;

var builder = WebApplication.CreateBuilder(args);

// Register controllers
builder.Services.AddControllers();

//Configure CORS
builder.Services.AddCors(options=>
{
    options.AddPolicy("FrontendPolicy", policy =>
    {
        policy.WithOrigins("http://localhost:5174");
        policy.AllowAnyMethod();
        policy.AllowAnyHeader();
    });
});

// Configure Swagger
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

//Database configuration
builder.Services.AddDbContext<DailyHilfyContext>(options => options.UseSqlite("Data Source = DailyHilfy.db"));
builder.Services.AddScoped<AnalyticsService>();

var app = builder.Build();

// Enable Swagger in development
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseHttpsRedirection();

app.UseCors("FrontendPolicy");

app.UseAuthorization();

app.MapControllers();

app.Run();
