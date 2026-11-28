$ErrorActionPreference = "Stop"
Set-Location (Split-Path -Parent $PSScriptRoot)

Push-Location app
npm install
npm test
Pop-Location

if (Get-Command docker -ErrorAction SilentlyContinue) {
  docker compose -f docker/docker-compose.yml config
}
if (Get-Command helm -ErrorAction SilentlyContinue) {
  helm lint helm/futuregram
  helm template futuregram helm/futuregram --namespace futuregram-dev
}
