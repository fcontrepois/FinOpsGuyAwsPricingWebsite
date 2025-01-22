+++
archetype = "services"
title = "{{ replace .Name "-" " " | title }}"
weight = 20
+++

This page is a summary of all services.

## Number of all services

<div id="aq_tb_100"></div>
{{< graphs/arquero 100 "https://data.frankcontrepois.com/FinOpsGuyAwsPricingElaboratedData/services_all.csv" >}}
tb=tb.rollup({count: d => op.count()});
document.getElementById("aq_tb_100").innerHTML = tb.toHTML(
  {
    style: {
      th: "font-weight: bold;",
      table: "width:1px; white-space: nowrap; align: center; margin-left: auto; margin-right: auto;"
    }
  }
);
{{< /graphs/arquero >}}

# Service and regions
## Service to region mapping
{{< graphs/vegalight 401 >}}
{
  "$schema": "https://vega.github.io/schema/vega-lite/v5.json",
  "data": {
    "url": "https://data.frankcontrepois.com/FinOpsGuyAwsPricingElaboratedData/region_to_service.csv"
  },
  "transform": [
    {
      "aggregate": [{"op": "count", "as": "count"}],
      "groupby": ["service"]
    },
    {
      "sort": [{"field": "count", "order": "descending"}]
    }
  ],
  "mark": {"type": "rect", "tooltip": true},
  "encoding": {
    "x": {
      "field": "regioncode",
      "type": "nominal",
      "title": "Region",
      "axis": {"orient": "top"}
    },
    "y": {
      "field": "service",
      "type": "nominal",
      "sort": {"field": "count", "order": "descending"},
      "title": "Service"
    }
  }
}

{{< /graphs/vegalight >}}

## All services

{{% children sort="weight" %}}
