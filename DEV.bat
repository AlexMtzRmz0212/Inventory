@echo off
setlocal
cd /d "%~dp0"
rem Used to tell this project's server apart from other programs on the same ports.
set "APPDIR=%~dp0"
rem The server uses the first free port in this range.
set "FIRST=3003"
set "LAST=3010"

rem DEV.bat        start the dev server in the background and open (or refresh) the page
rem DEV.bat stop   stop the background dev server
if /i "%~1"=="stop" goto :stop

if not exist node_modules (
  echo Installing dependencies...
  call npm install || goto :fail
)

if not exist .env.local (
  echo.
  echo No .env.local found. Running with sample data and no private login.
  echo Copy .env.example to .env.local to use Notion and the owner password.
  echo.
)

rem Already running? Then just show the page.
call :mine
set "DEVPORT=%errorlevel%"
if not "%DEVPORT%"=="0" goto :ready

call :free
set "DEVPORT=%errorlevel%"
if "%DEVPORT%"=="0" goto :nofree
if not "%DEVPORT%"=="%FIRST%" echo Port %FIRST% is taken. Using port %DEVPORT% instead.
echo Starting the dev server in the background on port %DEVPORT%...
powershell -NoProfile -Command "Start-Process -WindowStyle Hidden -FilePath cmd.exe -ArgumentList '/c npm run dev -- -p %DEVPORT% > dev-server.log 2>&1' -WorkingDirectory '%~dp0'"
for /l %%i in (1,1,60) do (
  call :mine
  if errorlevel 1 goto :ready
  timeout /t 1 /nobreak >nul
)
echo.
echo The server did not come up in 60 seconds. See dev-server.log
goto :fail

:ready
echo Inventory is at http://localhost:%DEVPORT%
rem If a browser window is already showing the page, refresh it. Otherwise open a new one.
rem A tab left over from a different port is not refreshed; a new one is opened instead.
rem Only the active tab of a browser window can be found, so keep the Inventory tab in front.
powershell -NoProfile -Command "$f = 'node_modules\.dev-port'; $last = if (Test-Path $f) { Get-Content $f } else { $env:FIRST }; Set-Content $f $env:DEVPORT; if ($last -eq $env:DEVPORT) { $w = Get-Process chrome,msedge,firefox,brave,opera -ErrorAction SilentlyContinue | Where-Object { $_.MainWindowTitle -like 'Inventory*' } | Select-Object -First 1; if ($w) { $s = New-Object -ComObject WScript.Shell; if ($s.AppActivate($w.Id)) { Start-Sleep -Milliseconds 300; $s.SendKeys('{F5}'); exit 0 } } }; Start-Process ('http://localhost:' + $env:DEVPORT)"
rem "exit" (not "exit /b") closes the window even when this was started from an open prompt.
exit

:stop
call :mine
if not errorlevel 1 (
  echo The dev server is not running.
  goto :eof
)
powershell -NoProfile -Command "Get-NetTCPConnection -State Listen -ErrorAction SilentlyContinue | Where-Object { $_.LocalPort -ge [int]$env:FIRST -and $_.LocalPort -le [int]$env:LAST } | Select-Object -ExpandProperty OwningProcess -Unique | ForEach-Object { $c = (Get-CimInstance Win32_Process -Filter ('ProcessId=' + $_)).CommandLine; if ($c -and $c.IndexOf($env:APPDIR, [StringComparison]::OrdinalIgnoreCase) -ge 0) { Stop-Process -Id $_ -Force } }"
echo Dev server stopped.
goto :eof

rem Exit code: the port this project's server is listening on, or 0 if it is not running.
:mine
powershell -NoProfile -Command "$l = Get-NetTCPConnection -State Listen -ErrorAction SilentlyContinue | Where-Object { $_.LocalPort -ge [int]$env:FIRST -and $_.LocalPort -le [int]$env:LAST } | Sort-Object LocalPort; foreach ($x in $l) { $c = (Get-CimInstance Win32_Process -Filter ('ProcessId=' + $x.OwningProcess)).CommandLine; if ($c -and $c.IndexOf($env:APPDIR, [StringComparison]::OrdinalIgnoreCase) -ge 0) { exit $x.LocalPort } }; exit 0"
exit /b %errorlevel%

rem Exit code: the first port nothing is listening on, or 0 if the whole range is taken.
:free
powershell -NoProfile -Command "$used = @((Get-NetTCPConnection -State Listen -ErrorAction SilentlyContinue).LocalPort); foreach ($n in [int]$env:FIRST..[int]$env:LAST) { if ($used -notcontains $n) { exit $n } }; exit 0"
exit /b %errorlevel%

:nofree
echo.
echo Every port from %FIRST% to %LAST% is taken. Close one of those programs, then run DEV.bat again.
pause
exit /b 1

:fail
echo.
echo Setup failed. See the error above.
pause
exit /b 1
