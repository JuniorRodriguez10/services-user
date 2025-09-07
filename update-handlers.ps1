# update-handlers.ps1
Write-Host "=== Corrigiendo configuración de handlers en AWS Lambda ==="

$region = "us-east-1"

$functions = @(
    @{ Name = "register-user-lambda"; Handler = "src/handlers/register.handler" },
    @{ Name = "user-login-lambda"; Handler = "src/handlers/login.handler" },
    @{ Name = "update-profile-lambda"; Handler = "src/handlers/updateProfile.handler" },
    @{ Name = "get-profile-lambda"; Handler = "src/handlers/getProfile.handler" },
    @{ Name = "upload-avatar-lambda"; Handler = "src/handlers/uploadAvatar.handler" }
)

foreach ($fn in $functions) {
    Write-Host "Configurando $($fn.Name) -> $($fn.Handler)"
    aws lambda update-function-configuration `
        --function-name $fn.Name `
        --handler $fn.Handler `
        --region $region
}

Write-Host "=== Handlers corregidos correctamente ==="
