---
title: "FMCG Multi-SKU Demand Forecasting & Restock Optimization System"
tagline: "End-to-end demand forecasting and (s, S) restock optimization for Indonesian multi-SKU FMCG supply chains"
summary: "An end-to-end multi-SKU FMCG demand forecasting and (s, S) inventory restock system combining a PostgreSQL star schema, 49 leakage-free SQL window features, LightGBM/XGBoost modeling (20.18% WMAPE), SHAP explainability, and a CPU-only FastAPI Docker service (< 768 MB RAM)."
tier: "featured"
projectType: "Data Science, Machine Learning & MLOps"
statusBadge: "Data Science · Machine Learning & MLOps"
techStack: ["Python", "PostgreSQL", "SQL (CTE & Window Functions)", "LightGBM", "XGBoost", "SHAP", "FastAPI", "Docker"]
keyFeatures:
  - "54,825 daily transactions across 15 SKUs and 5 Indonesian distribution regions modeling payday, weekend, Ramadan seasonality, and promo elasticity"
  - "PostgreSQL star schema and analytical SQL CTE pipeline with ROWS BETWEEN N PRECEDING AND 1 PRECEDING producing 49 leakage-free engineered features"
  - "20.18% Validation WMAPE (+19.52% vs SQL 7-Day Moving Average baseline) benchmarking Ridge, LightGBM (3-fold chronological TimeSeriesSplit), and XGBoost with SHAP TreeExplainer"
  - "Automated 95% service-level Safety Stock, Reorder Point (ROP), and Recommended Order Quantity (ROQ) under an (s, S) policy served via CPU-only FastAPI Docker (< 768 MB RAM) with drift monitoring and Power BI readiness"
github_link: "https://github.com/devhabil/fmcg-demand-forecasting"
order: 7
---

## Overview

**FMCG Multi-SKU Demand Forecasting & Restock Optimization System** is an end-to-end data science, machine learning, and MLOps solution tailored for Indonesian multi-SKU and multi-region FMCG distribution. Working across **54,825 daily transactions spanning 15 SKUs and 5 distribution regions**, the system connects warehouse-level analytical SQL feature engineering to chronological forecasting models, business-interpretable SHAP explanations, and automated inventory restock decisions.

## Data Warehouse & Leakage-Free SQL Feature Engineering

- **PostgreSQL Star Schema:** Organizes daily SKU-region demand, calendar events, and promotional signals in a normalized analytical star schema suitable for reproducible training and downstream BI reporting.
- **Leakage-Free Window Functions:** Constructs **49 engineered features** inside PostgreSQL using Common Table Expressions (CTEs) and strictly historical window frames (`ROWS BETWEEN N PRECEDING AND 1 PRECEDING`), preventing target leakage into lag, rolling demand, volatility, and promotional elasticity features.
- **Indonesian FMCG Demand Dynamics:** Explicitly captures payday demand surges, weekend shopping shifts, Ramadan seasonal peaks, and discount/promotion lift across regional distribution hubs.

## Chronological Modeling & Business Interpretability

- **Model Benchmarking:** Trains and compares **Ridge Regression**, **LightGBM** (validated via **3-fold chronological `TimeSeriesSplit`**), and **XGBoost** against a transparent **SQL 7-Day Moving Average** baseline.
- **Validation Performance:** Achieves **20.18% Validation WMAPE**, representing a **+19.52% improvement** over the SQL 7-Day Moving Average baseline.
- **SHAP Explainability:** Integrates **SHAP `TreeExplainer`** to attribute SKU- and region-level forecast movements to concrete commercial drivers such as promotional campaigns, Ramadan seasonality, and payday timing.

## Automated (s, S) Restock Policy & Production Serving

- **Inventory Optimization:** Converts demand forecasts and error distributions into automated **(s, S) inventory policy** parameters—computing **Safety Stock at a 95% service level**, **Reorder Point (ROP)**, and **Recommended Order Quantity (ROQ)**.
- **Lightweight Containerized API:** Exposes forecasting and restock recommendations through a **FastAPI** service packaged in a **CPU-only Docker container** running within a **`< 768 MB` memory footprint** for cost-effective production deployment.
- **MLOps & Commercial Readiness:** Incorporates **drift monitoring** to detect shifts in input distributions or forecast accuracy over time, alongside structured outputs ready for **Power BI** supply chain and commercial dashboards.

## Key Results

- **20.18% Validation WMAPE** (`+19.52%` improvement vs. SQL 7-Day Moving Average baseline)
- **49 Leakage-Free Engineered Features** built via PostgreSQL CTEs and strict historical window frames
- **`< 768 MB` Container Memory Footprint** (CPU-only FastAPI Docker production-ready service)
