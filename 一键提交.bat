@echo off
chcp 65001 >nul
git add .
git commit -m "update %date:~0,4%%date:~5,2%%date:~8,2%-%time:~0,2%%time:~3,2%"
git push origin master
pause
