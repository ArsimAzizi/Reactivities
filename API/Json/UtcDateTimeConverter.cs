using System.Text.Json;
using System.Text.Json.Serialization;

namespace API.Json;

/// <summary>
/// Treats every <see cref="DateTime"/> crossing the API boundary as UTC.
/// Reading: values with an offset are converted to UTC; values without one are assumed to already be UTC.
/// Writing: always emits a trailing "Z" so clients know to convert to their local time.
/// (SQLite doesn't store DateTimeKind, so values read from the database come back as Unspecified.)
/// </summary>
public class UtcDateTimeConverter : JsonConverter<DateTime>
{
    public override DateTime Read(ref Utf8JsonReader reader, Type typeToConvert, JsonSerializerOptions options)
        => ToUtc(reader.GetDateTime());

    public override void Write(Utf8JsonWriter writer, DateTime value, JsonSerializerOptions options)
        => writer.WriteStringValue(ToUtc(value));

    private static DateTime ToUtc(DateTime value) => value.Kind switch
    {
        DateTimeKind.Local => value.ToUniversalTime(),
        DateTimeKind.Unspecified => DateTime.SpecifyKind(value, DateTimeKind.Utc),
        _ => value,
    };
}
