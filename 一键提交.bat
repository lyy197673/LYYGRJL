@echo off
chcp 65001 >nul
for /f "tokens=2 delims==" %%a in ('wmic os get localdatetime /value') do set dt=%%a
set datestr=%dt:~0,4%%dt:~4,2%%dt:~6,2%-%dt:~8,2%%dt:~10,2%
git add .
git commit -m "update %datestr%"
git push origin master
pause
