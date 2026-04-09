@echo off
curl -s "https://start.spring.io/starter.zip?type=maven-project&language=java&bootVersion=3.4.0&baseDir=backend&groupId=com.healthcare&artifactId=api&name=healthcare-api&packageName=com.healthcare.api&packaging=jar&javaVersion=17&dependencies=web,data-jpa,postgresql,validation" -o backend.zip
tar -xf backend.zip
del backend.zip
cmd /c "npm install -g create-vite"
cmd /c "npx -y create-vite@latest frontend --template react"
