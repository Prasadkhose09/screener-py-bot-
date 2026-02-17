@echo off
set "JAVA_HOME=%JAVA_HOME%"
set "PATH=%PATH%;%CD%\.maven\apache-maven-3.9.6\bin"
call mvn -f pom.xml compile exec:java -Dexec.mainClass="com.bsebot.TestApi"
pause
