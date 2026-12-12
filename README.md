# 📨 API de Mensagens — Integração Python, Google Apps Script & Google Sheets

![Python](https://img.shields.io/badge/Python-3.x-3776AB?style=for-the-badge&logo=python&logoColor=white)
![Google Colab](https://img.shields.io/badge/Google%20Colab-F9AB00?style=for-the-badge&logo=googlecolab&logoColor=white)
![Google Apps Script](https://img.shields.io/badge/Google%20Apps%20Script-4285F4?style=for-the-badge&logo=google&logoColor=white)
![Google Sheets](https://img.shields.io/badge/Google%20Sheets-34A853?style=for-the-badge&logo=googlesheets&logoColor=white)


> Projeto prático desenvolvido para a **Avaliação Final do Módulo Fundamentos da Programação** (Generation Brasil — Turma AD05), demonstrando como construir uma API REST simples utilizando o ecossistema Google e consumi-la via Python.
> Projeto prático desenvolvido para a **Avaliação Final do Módulo Fundamentos da Programação** (Generation Brasil — Turma AD05), demonstrando como construir uma API REST simples utilizando o ecossistema Google e consumi-la via Python.

---

## 🔗 Acesso Rápido aos Recursos

* 📓 **Notebook Executivo (Google Colab):** [Abrir `mensagens.ipynb` no Colab](https://colab.research.google.com/drive/1PikrgRymtakgeWxNufVb0ngAAj1y_mMQ)
* 📊 **Base de Dados (Google Sheets):** [Visualizar Planilha de Registros](https://docs.google.com/spreadsheets/d/18lUtRMLSS3HYW4MTAlflkJFVG99_MTTtqjY-G5bP4Fs/edit?usp=sharing)
[![Abrir no Colab](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/github/ClebersonBS/mensagens-api/blob/main/mensagens.ipynb)

---

## 📌 Visão Geral do Projeto

O objetivo desta aplicação é permitir o envio e a consulta de registros (`nome` e `email`) sem acoplar o código Python diretamente às credenciais ou bibliotecas internas do Google Planilhas. Para isso, o **Google Apps Script** atua como uma camada intermediária (Web App) que recebe requisições HTTP (`POST` e `GET`) e manipula a planilha automaticamente.

### O que foi praticado neste projeto:
* Envio de payloads JSON via requisições **HTTP POST** com a biblioteca `requests`.
* Leitura e desserialização de respostas **HTTP GET** em formato JSON.
* Iteração sobre listas de dicionários e reutilização de funções em Python.
* Exposição de funções `doPost(e)` e `doGet(e)` como endpoint web no Google Apps Script.
* Execução e testes interativos em ambiente de nuvem utilizando **Google Colab** (`.ipynb`).

---

## 🏗️ Arquitetura e Fluxo de Dados

```text
┌───────────────────────────┐         HTTPS (JSON)         ┌─────────────────────────────┐
│   Cliente Python (Colab)  │ ───────────────────────────▶ │   Google Apps Script        │
│   mensagens.ipynb         │                              │   Web App (/exec)           │
│                           │ ◀─────────────────────────── │   doPost() / doGet()        │
└───────────────────────────┘         JSON / Texto         └──────────────┬──────────────┘
                                                                          │
                                                                          ▼
                                                           ┌─────────────────────────────┐
                                                           │   Google Sheets             │
                                                           │   Colunas: Data | Nome | Email
                                                           └─────────────────────────────┘
