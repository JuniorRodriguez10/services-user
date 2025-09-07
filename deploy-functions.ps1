# deploy-functions.ps1
# Script para empaquetar y desplegar todas las funciones Lambda

Write-Host "=== Desplegando funciones Lambda ==="

# Lista de funciones con sus archivos handler principales
$functions = @{
    "register-user-lambda" = "src/handlers/register.js"
    "user-login-lambda"    = "src/handlers/login.js"
    "update-profile-lambda"= "src/handlers/updateProfile.js"
    "get-profile-lambda"   = "src/handlers/getProfile.js"
    "upload-avatar-lambda" = "src/handlers/uploadAvatar.js"
}

foreach ($function in $functions.GetEnumerator()) {
    $functionName = $function.Key
    $entryFile    = $function.Value
    $zipFile      = "$functionName.zip"

    Write-Host "Empaquetando $functionName -> $zipFile"

    # Empaquetar la carpeta src COMPLETA (mantiene estructura src/handlers/...)
    if (Test-Path $zipFile) { Remove-Item $zipFile -Force }
    Compress-Archive -Path @("src", "node_modules", "package.json", "package-lock.json") -DestinationPath $zipFile -Force


    Write-Host "Subiendo código a Lambda: $functionName"
    aws lambda update-function-code `
        --function-name $functionName `
        --zip-file fileb://$zipFile `
        --region us-east-1 | Out-Null

    # Obtener solo el nombre del archivo (ej: register.js → register.handler)
    $handlerFile = [System.IO.Path]::GetFileName($entryFile)
    $handlerName = ($entryFile -replace "\\", "/") -replace "\.js$", ".handler"

    Write-Host "Configurando handler: $handlerName"
    aws lambda update-function-configuration `
        --function-name $functionName `
        --handler $handlerName `
        --region us-east-1 | Out-Null

    Write-Host "$functionName desplegado correctamente.`n"
}

Write-Host "=== Todas las funciones desplegadas ==="
