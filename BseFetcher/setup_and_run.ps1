$ErrorActionPreference = "Stop"

$mavenVersion = "3.9.6"
$mavenUrl = "https://repo.maven.apache.org/maven2/org/apache/maven/apache-maven/$mavenVersion/apache-maven-$mavenVersion-bin.zip"
$installDir = "$PSScriptRoot\.maven"
$mavenHome = "$installDir\apache-maven-$mavenVersion"
$mavenBin = "$mavenHome\bin"

# Check if Maven is already in PATH
if (Get-Command "mvn" -ErrorAction SilentlyContinue) {
    Write-Host "Maven is already installed globaly."
    & mvn clean install
    if ($LASTEXITCODE -eq 0) {
        & mvn exec:java
    }
    exit
}

# Check if local Maven exists
if (-not (Test-Path "$mavenBin\mvn.cmd")) {
    Write-Host "Maven not found locally. Downloading Maven $mavenVersion..."
    
    if (-not (Test-Path $installDir)) {
        New-Item -ItemType Directory -Force -Path $installDir | Out-Null
    }

    $zipPath = "$installDir\maven.zip"
    Invoke-WebRequest -Uri $mavenUrl -OutFile $zipPath
    
    Write-Host "Extracting Maven..."
    Expand-Archive -Path $zipPath -DestinationPath $installDir -Force
    
    Remove-Item $zipPath
    Write-Host "Maven installed to $mavenHome"
} else {
    Write-Host "Using local Maven from $mavenHome"
}

# Add to PATH temporarily
$env:PATH = "$mavenBin;$env:PATH"

# Verify
& mvn -version

# Build and Run
Write-Host "Building Project..."
& mvn clean install -DskipTests

if ($LASTEXITCODE -eq 0) {
    Write-Host "Running Bot..."
    & mvn exec:java
} else {
    Write-Host "Build Failed!" -ForegroundColor Red
}
