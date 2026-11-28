@echo off
setlocal
cd /d "%~dp0"
title SparkHire web — build & publish static site
echo.
echo  Building static Next.js export...
call npm run build
if errorlevel 1 (
  echo Build failed.
  pause
  exit /b 1
)

set "HUB=%~dp0..\SparkMiner\tools\download_hub"
echo.
echo  Publishing to %HUB%
robocopy "%~dp0out" "%HUB%" /E /NFL /NDL /NJH /NJS /nc /ns /np
echo.
echo  Done. Serve via fleet relay: http://127.0.0.1:8766/
pause
exit /b 0
