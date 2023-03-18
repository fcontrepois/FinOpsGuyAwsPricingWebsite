+++
archetype = "services"
title = "{{ replace .Name "-" " " | title }}"
weight = 20
+++

This page is a summary of all services.

## Number of all services

{{< graphs/table-rollup 100 "http://data.frankcontrepois.com/FinOpsGuyAwsPricingData/services_all.csv" "{count: d => op.count()}" >}}

## Service to region mapping

{{% children sort="weight" %}}
