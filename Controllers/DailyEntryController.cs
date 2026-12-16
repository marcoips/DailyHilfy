using DailyHilfy.Models;
using Microsoft.AspNetCore.Mvc;
using DailyHilfy.DTOs;
using DailyHilfy.Data;
using Microsoft.EntityFrameworkCore;

namespace DailyHilfy.Controllers;

[ApiController]
[Route("api/[controller]")]
public class DailyEntryController : ControllerBase
{
    private readonly DailyHilfyContext _context;

    public DailyEntryController(DailyHilfyContext context)
    {
        _context = context;
    }

    
    [HttpGet]
    public async Task<ActionResult<IEnumerable<DailyEntryResponseDto>>> GetAll()
    {
        var entries = await _context.DailyEntries
            .AsNoTracking()
            .Select(entry => new DailyEntryResponseDto
            {
                Id = entry.Id,
                Date = entry.Date,
                WorkMinutes = entry.WorkMinutes,
                WorkDescription = entry.WorkDescription,
                ExerciseMinutes = entry.ExerciseMinutes,
                ExerciseDescription = entry.ExerciseDescription,
                FinanceAmount = entry.FinanceAmount,
                FinanceType = entry.FinanceType,
                FinanceDescription = entry.FinanceDescription,
                Notes = entry.Notes
            })
            .ToListAsync();

        return Ok(entries);
    }


    [HttpGet("summary/today")]
    public async Task<ActionResult<DailyDashboardSummaryDto>> GetTodaySummary()
    {
        var today = DateOnly.FromDateTime(DateTime.Today);

        var entries = await _context.DailyEntries
            .AsNoTracking()
            .Where(entry => entry.Date == today)
            .ToListAsync();

        var summary = new DailyDashboardSummaryDto
        {
            Date = today,
            WorkMinutes = entries.Sum(entry => entry.WorkMinutes),
            ExerciseMinutes = entries.Sum(entry => entry.ExerciseMinutes),
            TotalExpenses = entries
                .Where(entry => entry.FinanceType == "Expense")
                .Sum(entry => entry.FinanceAmount ?? 0),
            EntryCount = entries.Count
        };

        return Ok(summary);
    }




    [HttpPost]
    public async Task<ActionResult<DailyEntryResponseDto>> Create(CreateDailyEntryDto dto)
    {
        var entry = new DailyEntry
        {
            Date = dto.Date,
            WorkMinutes = dto.WorkMinutes,
            WorkDescription = dto.WorkDescription,
            ExerciseMinutes = dto.ExerciseMinutes,
            ExerciseDescription = dto.ExerciseDescription,
            FinanceAmount = dto.FinanceAmount,
            FinanceType = dto.FinanceType,
            FinanceDescription = dto.FinanceDescription,
            Notes = dto.Notes
        };

        _context.DailyEntries.Add(entry);

        await _context.SaveChangesAsync();

        var response = new DailyEntryResponseDto
        {
            Id = entry.Id,
            Date = entry.Date,
            WorkMinutes = entry.WorkMinutes,
            WorkDescription = entry.WorkDescription,
            ExerciseMinutes = entry.ExerciseMinutes,
            ExerciseDescription = entry.ExerciseDescription,
            FinanceAmount = entry.FinanceAmount,
            FinanceType = entry.FinanceType,
            FinanceDescription = entry.FinanceDescription,
            Notes = entry.Notes
        };

        return CreatedAtAction(
            nameof(GetById),
            new { id = entry.Id },
            response
        );
    }



    [HttpGet("{id:int}")]
    public async Task<ActionResult<DailyEntryResponseDto>> GetById(int id)
    {
        var entry = await _context.DailyEntries
            .AsNoTracking()
            .Where(e => e.Id == id)
            .Select(entry => new DailyEntryResponseDto
            {
                Id = entry.Id,
                Date = entry.Date,
                WorkMinutes = entry.WorkMinutes,
                WorkDescription = entry.WorkDescription,
                ExerciseMinutes = entry.ExerciseMinutes,
                ExerciseDescription = entry.ExerciseDescription,
                FinanceAmount = entry.FinanceAmount,
                FinanceType = entry.FinanceType,
                FinanceDescription = entry.FinanceDescription,
                Notes = entry.Notes
            })
            .FirstOrDefaultAsync();

        if (entry is null)
        {
            return NotFound();
        }

        return Ok(entry);
    }


    [HttpPut("{id:int}")]
    public async Task<IActionResult> Update(
    int id,
    UpdateDailyEntryDto dto)
    {
        var entry = await _context.DailyEntries.FindAsync(id);

        if (entry is null)
        {
            return NotFound();
        }

        entry.Date = dto.Date;
        entry.WorkMinutes = dto.WorkMinutes;
        entry.WorkDescription = dto.WorkDescription;
        entry.ExerciseMinutes = dto.ExerciseMinutes;
        entry.ExerciseDescription = dto.ExerciseDescription;
        entry.FinanceAmount = dto.FinanceAmount;
        entry.FinanceType = dto.FinanceType;
        entry.FinanceDescription = dto.FinanceDescription;
        entry.Notes = dto.Notes;

        await _context.SaveChangesAsync();

        return NoContent();
    }


    [HttpDelete("{id:int}")]
    public async Task<IActionResult> Delete(int id)
    {
        var entry = await _context.DailyEntries.FindAsync(id);

        if (entry is null)
        {
            return NotFound();
        }

        _context.DailyEntries.Remove(entry);

        await _context.SaveChangesAsync();

        return NoContent();
    }

}
