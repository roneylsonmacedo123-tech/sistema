@echo off
chcp 65001 > nul
title GestaoCred - modo DEV (testes)
echo.
echo   Abrindo o GestaoCred no AMBIENTE DE TESTES...
echo.

rem O site mora na pasta "programa", ao lado desta pasta "abrir".
cd /d "%~dp0..\programa"

echo   [1/4] Conferindo se este computador tem o Node instalado...
where node > nul 2>&1
if errorlevel 1 (
  echo         Nao encontrei o Node. Ele precisa estar instalado para o programa abrir.
  goto erro
)

echo   [2/4] Conferindo a configuracao do banco de testes...
if not exist ".env.development.local" (
  echo         Falta o arquivo programa\.env.development.local
  echo         Copie o programa\.env.example com esse nome e preencha com os dados
  echo         do projeto DE TESTES do Supabase. Veja o README.md.
  goto erro
)

echo   [3/4] Conferindo as pecas do programa (na primeira vez demora um pouco)...
if not exist "node_modules" (
  call npm install
  if errorlevel 1 goto erro
)

echo   [4/4] Subindo o programa e abrindo o navegador.
echo.
echo   Para PARAR o programa, feche esta janela.
echo.
rem Espera uns segundos para o programa subir antes de abrir a pagina.
start "" cmd /c "timeout /t 6 > nul & start http://localhost:3000"
call npm run dev
if errorlevel 1 goto erro
goto fim

:erro
echo.
echo   Alguma coisa deu errado nas linhas acima.
echo   Copie a mensagem e mande para o Claude - nao feche antes de copiar.
echo.
pause
exit /b 1

:fim
echo.
echo   O programa parou. Pode fechar esta janela.
pause
