# Инструкция по деплою
1. Склонировать репозиторий ```git clone git@github.com:k0swel/web-lab2.git```
2. Собрать докер-образ ```docker image build --tag web-lab2:1.0 --network host . ```
3. Запустить докер-образ ```docker run --network host web-lab2:1.0```
