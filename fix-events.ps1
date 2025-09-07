# test-functions.ps1
# Script para probar todas las Lambdas con payloads de ejemplo

$tests = @(
    @{ Name="register-user-lambda"; File="event-register.json" },
    @{ Name="user-login-lambda"; File="event-login.json" },
    @{ Name="update-profile-lambda"; File="event-updateProfile.json" },
    @{ Name="get-profile-lambda"; File="event-getProfile.json" },
    @{ Name="upload-avatar-lambda"; File="event-uploadAvatar.json" }
)

foreach ($test in $tests) {
    $fn = $test.Name
    $eventFile = $test.File
    $responseFile = "response-$fn.json"

    Write-Host "Invocando $fn con $eventFile..."

    # Compactar JSON a una sola línea (ASCII-safe)
    $payload = Get-Content $eventFile -Raw | ConvertFrom-Json | ConvertTo-Json -Compress

    aws lambda invoke `
        --function-name $fn `
        --payload $payload `
        --region us-east-1 `
        $responseFile

    Write-Host "Respuesta de $fn:"
    if (Test-Path $responseFile) {
        Get-Content $responseFile
    } else {
        Write-Host "⚠️ No se generó $responseFile"
    }
    Write-Host "`n-----------------------------`n"
}
